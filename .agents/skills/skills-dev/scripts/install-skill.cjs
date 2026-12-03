#!/usr/bin/env node
/**
 * install-skill.cjs — Action unitaire d'installation d'un skill dans un agent
 * 1. Synchronise le skill vers le Hub central si créé localement
 * 2. Inscrit le skill dans la fiche de poste YAML (skills:)
 * 3. Configure le Git Sparse-Checkout pour intégrer le skill sélectionné
 * Encodage strict : UTF-8 sans BOM.
 */

const fs = require('fs');
const path = require('path');
const {
    resolveWorkspace,
    CTX,
    WORKBENCH_ROOT,
    SKILLS_ROOT,
    getAvailableSkills,
    getAgentPatterns,
    setAgentPatterns
} = require('./common.cjs');

function copyDirSync(src, dest) {
    fs.mkdirSync(dest, { recursive: true });
    const entries = fs.readdirSync(src, { withFileTypes: true });
    for (const entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);
        if (entry.isDirectory()) {
            copyDirSync(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
}

function registerSkillInFichesPoste(absPath, skillName, wbRoot) {
    const candidateDirs = [
        path.join(absPath, '.agents', 'fiche-poste'),
        path.join(absPath, 'fiche-poste'),
        path.join(wbRoot, 'fiche-poste')
    ];
    const seenFiles = new Set();
    const agentName = path.basename(absPath);

    for (const dir of candidateDirs) {
        if (!fs.existsSync(dir)) continue;
        const ymlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.yml') && f !== 'registre-agents.yml');

        for (const file of ymlFiles) {
            const isLocalAgentDir = dir.includes('.agents');
            const matchesAgent = file.includes(agentName) || isLocalAgentDir;
            if (!matchesAgent) continue;

            const filePath = path.join(dir, file);
            if (seenFiles.has(filePath)) continue;
            seenFiles.add(filePath);

            let content = fs.readFileSync(filePath, 'utf8');
            const regex = new RegExp(`^\\s*-\\s*${skillName}\\s*$`, 'm');
            if (regex.test(content)) {
                console.log(`ℹ️ Skill "${skillName}" déjà déclaré dans : ${path.basename(filePath)}`);
                continue;
            }

            const lines = content.split(/\r?\n/);
            const skillsIdx = lines.findIndex(l => l.trim() === 'skills:');
            if (skillsIdx !== -1) {
                let insertIdx = skillsIdx;
                for (let i = skillsIdx + 1; i < lines.length; i++) {
                    if (lines[i].match(/^\s+-\s+/)) {
                        insertIdx = i;
                    } else if (lines[i].match(/^[a-zA-Z0-9_-]+:/)) {
                        break;
                    }
                }
                const indent = lines[insertIdx].match(/^(\s+)/) ? lines[insertIdx].match(/^(\s+)/)[1] : '  ';
                lines.splice(insertIdx + 1, 0, `${indent}- ${skillName}`);
                fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
                console.log(`📝 Fiche de poste mise à jour : ${path.basename(filePath)} (+ ${skillName})`);
            }
        }
    }
}

function installSkill(targetAgentPath, skillName) {
    const absPath = resolveWorkspace(targetAgentPath || CTX.agentPath, WORKBENCH_ROOT);
    const localSkillDir = path.join(absPath, '.agents', 'skills', skillName);
    const hubSkillDir = path.join(WORKBENCH_ROOT, 'skills', skillName);

    // 1. Si le skill a été créé localement dans l'agent mais pas dans le Hub, le synchroniser vers le Hub
    if (!fs.existsSync(hubSkillDir) && fs.existsSync(localSkillDir)) {
        console.log(`📤 Synchronisation du skill local "${skillName}" vers le Hub central (${hubSkillDir})...`);
        copyDirSync(localSkillDir, hubSkillDir);
    }

    const available = getAvailableSkills();
    if (!available.includes(skillName) && !fs.existsSync(hubSkillDir)) {
        console.error(`❌ Le skill "${skillName}" n'existe pas dans le Hub central (${SKILLS_ROOT}).`);
        console.log(`ℹ️ Skills disponibles : ${available.join(', ')}`);
        return false;
    }

    // 2. Inscription dans la fiche de poste YAML (Hub et agent)
    registerSkillInFichesPoste(absPath, skillName, WORKBENCH_ROOT);

    // 3. Configuration Git Sparse-Checkout dans .agents
    const agentsSubmodule = path.join(absPath, '.agents');
    if (fs.existsSync(agentsSubmodule)) {
        const currentPatterns = getAgentPatterns(absPath);
        const pattern = `/skills/${skillName}/**`;

        if (!currentPatterns.includes(pattern)) {
            currentPatterns.push(pattern);
            setAgentPatterns(absPath, currentPatterns);
            console.log(`✅ Git Sparse-Checkout configuré pour "${skillName}" dans ${absPath}.`);
        } else {
            console.log(`ℹ️ Le motif Sparse-Checkout pour "${skillName}" est déjà actif.`);
        }
    }

    // 4. Régénération du registre synthétique si disponible
    const buildRegistryScript = path.join(WORKBENCH_ROOT, 'skills', 'ai-workbench', 'scripts', 'build-registry.cjs');
    if (fs.existsSync(buildRegistryScript)) {
        try {
            require('child_process').execSync(`node "${buildRegistryScript}"`, { stdio: 'pipe' });
            console.log(`✨ Registre ultra-compact régénéré avec succès.`);
        } catch (_) {}
    }

    console.log(`✨ Skill "${skillName}" installé et configuré avec succès pour l'agent !`);
    return true;
}

function main() {
    const args = process.argv.slice(2);
    if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
        console.log(`
Usage : node install-skill.cjs [target-path] <skill-name>

Description :
  1. Synchronise le skill vers le Hub central si créé localement.
  2. Inscrit le skill dans le tableau skills: de la fiche de poste YAML.
  3. Configure le motif Git Sparse-Checkout dans .agents/.
  4. Reconstruit le registre ultra-compact registre-agents.yml.
`);
        process.exit(0);
    }

    let targetPath = CTX.agentPath;
    let skillName = args[0];
    if (args.length >= 2 && !args[0].startsWith('--')) {
        targetPath = args[0];
        skillName = args[1];
    }

    if (!targetPath || !skillName) {
        console.error('❌ Paramètres manquants. Syntaxe : node install-skill.cjs [target-path] <skill-name>');
        process.exit(1);
    }

    try {
        installSkill(targetPath, skillName);
    } catch (err) {
        console.error(`\n❌ ERREUR : ${err.message}`);
        process.exit(1);
    }
}

if (require.main === module) {
    main();
}

module.exports = {
    installSkill,
    registerSkillInFichesPoste
};
