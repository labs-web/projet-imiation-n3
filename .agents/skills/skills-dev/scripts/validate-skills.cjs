#!/usr/bin/env node
/**
 * validate-skills.cjs — Validation statique déterministe des compétences IA
 * Supporte :
 * 1. Le mode local agent (.agents/skills/)
 * 2. Le mode Hub central à plat (skills/<skill>/)
 * 3. Le mode Hub central catégorisé (skills/<catégorie>/<skill>/)
 */

const fs = require('fs');
const path = require('path');

function findSkillsDirs() {
    const cwd = process.cwd();

    // 1. Détection du mode Hub central à plat skills/<skill>/
    const centralSkills = path.join(cwd, 'skills');
    if (fs.existsSync(centralSkills)) {
        const entries = fs.readdirSync(centralSkills).filter(e => {
            try {
                const fullPath = path.join(centralSkills, e);
                return fs.statSync(fullPath).isDirectory() && fs.existsSync(path.join(fullPath, 'SKILL.md'));
            } catch {
                return false;
            }
        }).map(e => path.join(centralSkills, e));

        if (entries.length > 0) {
            return { mode: 'hub_flat', paths: entries, root: centralSkills };
        }

        // Cas catégorisé résiduel
        const categories = fs.readdirSync(centralSkills).filter(c => {
            try { return fs.statSync(path.join(centralSkills, c)).isDirectory(); } catch { return false; }
        });
        const catSkillPaths = [];
        for (const cat of categories) {
            const catPath = path.join(centralSkills, cat);
            const skillsInCat = fs.readdirSync(catPath).filter(s => {
                try { return fs.statSync(path.join(catPath, s)).isDirectory(); } catch { return false; }
            }).map(s => path.join(catPath, s));
            catSkillPaths.push(...skillsInCat);
        }
        if (catSkillPaths.length > 0) {
            return { mode: 'hub_categorized', paths: catSkillPaths, root: centralSkills };
        }
    }

    // 2. Détection du mode local .agents/skills/
    const localSkills = path.join(cwd, '.agents', 'skills');
    if (fs.existsSync(localSkills)) {
        const entries = fs.readdirSync(localSkills).map(f => path.join(localSkills, f)).filter(p => {
            try { return fs.statSync(p).isDirectory(); } catch { return false; }
        });
        if (entries.length > 0) {
            return { mode: 'local', paths: entries, root: localSkills };
        }
    }

    // 3. Remontée hiérarchique éventuelle
    let current = cwd;
    while (current !== path.dirname(current)) {
        const candidate = path.join(current, '.agents', 'skills');
        if (fs.existsSync(candidate)) {
            const entries = fs.readdirSync(candidate).map(f => path.join(candidate, f)).filter(p => {
                try { return fs.statSync(p).isDirectory(); } catch { return false; }
            });
            if (entries.length > 0) {
                return { mode: 'local_ascendant', paths: entries, root: candidate };
            }
        }
        current = path.dirname(current);
    }

    return null;
}

const detection = findSkillsDirs();

console.log('🔍 [VALIDATION SKILLS] Analyse des compétences IA');
if (!detection || detection.paths.length === 0) {
    console.error('❌ ERREUR : Aucun répertoire de compétences (.agents/skills/ ou skills/<skill>/) introuvable.');
    process.exit(1);
}

console.log(`📂 Mode : ${detection.mode} | Répertoire racine : ${detection.root}`);
console.log(`ℹ️ ${detection.paths.length} skill(s) détecté(s)\n`);

let errorsCount = 0;
const requiredYamlKeys = ['name:', 'description:', 'version:'];

detection.paths.forEach(skillPath => {
    const skillName = path.basename(skillPath);
    const skillFile = path.join(skillPath, 'SKILL.md');
    const readmeFile = path.join(skillPath, 'README.md');

    // 1. Présence de SKILL.md
    if (!fs.existsSync(skillFile)) {
        console.error(`❌ ERREUR [${skillName}] : Fichier SKILL.md manquant !`);
        errorsCount++;
        return;
    }

    // 2. Encodage et frontmatter
    const buffer = fs.readFileSync(skillFile);
    const hasBom = buffer.length >= 3 && buffer[0] === 0xEF && buffer[1] === 0xBB && buffer[2] === 0xBF;
    if (hasBom) {
        console.error(`❌ ERREUR [${skillName}] : Encodage UTF-8 AVEC BOM détecté (strictement interdit) !`);
        errorsCount++;
    }

    const content = buffer.toString('utf8').replace(/^\uFEFF/, '').trimStart();
    if (!content.startsWith('---')) {
        console.error(`❌ ERREUR [${skillName}] : Frontmatter YAML manquant au début !`);
        errorsCount++;
        return;
    }

    const endOfYaml = content.indexOf('---', 3);
    if (endOfYaml === -1) {
        console.error(`❌ ERREUR [${skillName}] : Frontmatter YAML non fermé !`);
        errorsCount++;
        return;
    }

    const yamlHeader = content.substring(3, endOfYaml);
    const missingKeys = requiredYamlKeys.filter(k => !yamlHeader.includes(k));
    if (missingKeys.length > 0) {
        console.error(`❌ ERREUR [${skillName}] : Clés YAML obligatoires manquantes : ${missingKeys.join(', ')}`);
        errorsCount++;
        return;
    }

    // 3. Vérification limite <= 150 lignes (au-delà, découpage en capacites/ obligatoire)
    const lines = buffer.toString('utf8').split(/\r?\n/).length;
    if (lines > 150) {
        console.error(`❌ ERREUR [${skillName}] : SKILL.md dépasse la limite autorisée (${lines} lignes > 150) ! Découpage en sous-dossier capacites/ requis.`);
        errorsCount++;
        return;
    }

    // 4. Interdiction absolue de README.md dans les compétences (SKILL.md est la source unique)
    if (fs.existsSync(readmeFile)) {
        console.error(`❌ ERREUR [${skillName}] : Présence interdite d'un fichier README.md dans le skill (SKILL.md est la source unique et exclusive) !`);
        errorsCount++;
        return;
    }

    // 5. Interdiction des cases à cocher markdown (- [ ], - [x], [ ]) détectées comme TODO dans l'IDE
    const scanCheckboxesInDir = (dir) => {
        if (!fs.existsSync(dir)) return;
        const entries = fs.readdirSync(dir);
        for (const entry of entries) {
            const entryPath = path.join(dir, entry);
            const stat = fs.statSync(entryPath);
            if (stat.isDirectory()) {
                scanCheckboxesInDir(entryPath);
            } else if (entry.endsWith('.md')) {
                const mdContent = fs.readFileSync(entryPath, 'utf8');
                // Ignorer les blocs de code et le code en ligne pour ne tester que le texte markdown réel
                const cleanContent = mdContent.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '');
                const checkboxRegex = /(?:^[\s>]*[-*+]\s*\[[ xX]\]|(?:\s|^|\|)\[[ xX]\]\s+)/m;
                if (checkboxRegex.test(cleanContent)) {
                    const rel = path.relative(skillPath, entryPath);
                    console.error(`❌ ERREUR [${skillName}] : Présence de case à cocher markdown (- [ ]) dans ${rel} (interdit, détecté comme TODO dans l'IDE) !`);
                    errorsCount++;
                }
            }
        }
    };
    scanCheckboxesInDir(skillPath);

    console.log(`✅ [${skillName}] (${lines} lig.) : SKILL.md conforme.`);
});

console.log('\n----------------------------------------');
if (errorsCount > 0) {
    console.error(`❌ VALIDATION ÉCHOUÉE : ${errorsCount} erreur(s) bloquante(s).`);
    process.exit(1);
} else {
    console.log(`✨ TOUS LES SKILLS SONT CONFORMES (0 erreur bloquante) !`);
    process.exit(0);
}
