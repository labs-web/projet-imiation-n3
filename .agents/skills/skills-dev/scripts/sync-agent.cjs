#!/usr/bin/env node
/**
 * sync-agent.cjs — Action unitaire de synchronisation d'un agent avec agents/*.yml
 * Réconcilie le sparse-checkout des règles, compétences, sous-modules partagés et le README.md.
 * Encodage strict : UTF-8 sans BOM.
 */

const fs = require('fs');
const path = require('path');
const {
    exec,
    resolveWorkspace,
    CTX,
    WORKBENCH_ROOT,
    loadRegistry,
    findAgentEntry,
    getAgentPatterns,
    setAgentPatterns
} = require('./common.cjs');

function syncWorkbenchLocal(absWorkspace, entry, options) {
    console.log(`ℹ️ [Hub Central] Cas spécial "ai-workbench" : Synchronisation via manifestes JSON natifs Antigravity.`);

    const agentsDir = path.join(absWorkspace, '.agents');
    if (!fs.existsSync(agentsDir)) {
        fs.mkdirSync(agentsDir, { recursive: true });
    }

    // 1. Nettoyage des anciens dossiers de liens symboliques s'ils existent encore
    const legacyDirs = ['rules', 'skills', 'resources'];
    for (const legacy of legacyDirs) {
        const legacyPath = path.join(agentsDir, legacy);
        if (fs.existsSync(legacyPath)) {
            try {
                const stat = fs.lstatSync(legacyPath);
                if (stat.isDirectory() || stat.isSymbolicLink()) {
                    if (options.dryRun) {
                        console.log(`  [DRY-RUN] À supprimer : ancien dossier/lien symbolique .agents/${legacy}`);
                    } else {
                        fs.rmSync(legacyPath, { recursive: true, force: true });
                        console.log(`  🗑️ Ancien dossier de liens symboliques supprimé : .agents/${legacy}`);
                    }
                }
            } catch (e) {
                console.warn(`  ⚠️ Impossible de supprimer .agents/${legacy} : ${e.message}`);
            }
        }
    }

    // 2. Génération de .agents/rules.json
    const rulesList = entry.rules || [];
    const rulesConfig = {
        entries: [
            {
                path: 'rules',
                include_only: rulesList
            }
        ]
    };
    const rulesJsonPath = path.join(agentsDir, 'rules.json');
    const rulesJsonContent = JSON.stringify(rulesConfig, null, 2) + '\n';

    if (options.dryRun) {
        console.log(`  [DRY-RUN] À générer : .agents/rules.json (${rulesList.length} règles incluses)`);
    } else {
        fs.writeFileSync(rulesJsonPath, rulesJsonContent, 'utf8');
        console.log(`  ✨ .agents/rules.json généré (${rulesList.length} règles déclarées).`);
    }

    // 3. Génération de .agents/skills.json
    const requiredSkills = Array.from(new Set([...(entry.skills || []), 'skills-dev', 'agent-dev', 'docs']));
    const skillsConfig = {
        entries: [
            {
                path: 'skills',
                include_only: requiredSkills
            }
        ]
    };
    const skillsJsonPath = path.join(agentsDir, 'skills.json');
    const skillsJsonContent = JSON.stringify(skillsConfig, null, 2) + '\n';

    if (options.dryRun) {
        console.log(`  [DRY-RUN] À générer : .agents/skills.json (${requiredSkills.length} skills inclus)`);
    } else {
        fs.writeFileSync(skillsJsonPath, skillsJsonContent, 'utf8');
        console.log(`  ✨ .agents/skills.json généré (${requiredSkills.length} skills déclarés).`);
    }

    console.log(`✨ Espace local .agents/ de "ai-workbench" synchronisé avec succès via JSON natif.`);
    return true;
}

function syncAgent(identifier, options = { dryRun: false, autoPull: false }) {
    const registry = loadRegistry();
    const entry = findAgentEntry(registry, identifier);

    if (!entry) {
        console.error(`❌ Agent introuvable dans agents/*.yml : "${identifier}"`);
        console.log(`ℹ️ Agents disponibles : ${registry.map(a => a.agent).join(', ')}`);
        return false;
    }

    const absWorkspace = resolveWorkspace(entry.workspace, WORKBENCH_ROOT);
    const agentName = entry.agent;
    console.log(`\n🔄 [SYNCHRONISATION] Agent : ${entry.name} (${agentName})`);
    console.log(`📂 Workspace cible : ${absWorkspace}`);

    if (agentName === 'ai-workbench') {
        return syncWorkbenchLocal(absWorkspace, entry, options);
    }

    if (!fs.existsSync(absWorkspace)) {
        console.error(`❌ Le répertoire physique du workspace n'existe pas : ${absWorkspace}`);
        return false;
    }

    const agentsSubmodule = path.join(absWorkspace, '.agents');
    if (!fs.existsSync(agentsSubmodule)) {
        console.warn(`⚠️ Sous-module .agents non encore initialisé dans : ${absWorkspace}`);
        console.log(`👉 Exécutez d'abord : node skills/ai-workbench/scripts/init-agent.cjs "${absWorkspace}" --agent ${agentName}`);
        return false;
    }

    // 1. Calcul des motifs attendus dans .agents
    const expectedPatterns = [
        '!/*',
        '!/fiches-postes/**'
    ];
    (entry.rules || []).forEach(r => {
        expectedPatterns.push(`/rules/${r}`);
    });
    (entry.skills || []).forEach(s => {
        expectedPatterns.push(`/skills/${s}/**`);
    });

    const currentPatterns = getAgentPatterns(absWorkspace);

    // Comparaison des motifs
    const toAdd = expectedPatterns.filter(p => !currentPatterns.includes(p));
    const toRemove = currentPatterns.filter(p => !expectedPatterns.includes(p));

    console.log(`📊 État Sparse-Checkout (.agents) :`);
    console.log(`   - Motifs actuels  : ${currentPatterns.length}`);
    console.log(`   - Motifs attendus : ${expectedPatterns.length}`);

    if (toAdd.length > 0) {
        console.log(`   ➕ À ajouter (${toAdd.length}) : ${toAdd.join(', ')}`);
    }
    if (toRemove.length > 0) {
        console.log(`   ➖ À retirer (${toRemove.length}) : ${toRemove.join(', ')}`);
    }

    if (toAdd.length === 0 && toRemove.length === 0) {
        console.log(`   ✅ Sparse-checkout .agents déjà 100% conforme au registre agents/.`);
    } else if (options.dryRun) {
        console.log(`   [DRY-RUN] Les modifications de sparse-checkout ne sont pas appliquées.`);
    } else {
        setAgentPatterns(absWorkspace, expectedPatterns);
        console.log(`   ✅ Sparse-checkout .agents réconcilié avec succès.`);
    }

    // 2. Gestion des sous-modules partagés (shared_submodules)
    if (entry.shared_submodules && Array.isArray(entry.shared_submodules)) {
        console.log(`🔗 Contrôle des sous-modules partagés (${entry.shared_submodules.length}) :`);
        entry.shared_submodules.forEach(sub => {
            const subPath = path.join(absWorkspace, sub.path);
            if (!fs.existsSync(subPath)) {
                if (options.dryRun) {
                    console.log(`   [DRY-RUN] Sous-module "${sub.name}" manquant dans ${sub.path} (à cloner depuis ${sub.repository}).`);
                } else {
                    console.log(`   ➕ Ajout du sous-module partagé "${sub.name}" dans ${sub.path}...`);
                    exec(`git submodule add ${sub.repository} ${sub.path}`, absWorkspace);
                    console.log(`   ✅ Sous-module "${sub.name}" lié.`);
                }
            } else {
                console.log(`   ℹ️ Sous-module "${sub.name}" présent dans ${sub.path}.`);
            }

            // Application du sparse-checkout sur le sous-module partagé
            if (sub.sparse && Array.isArray(sub.sparse) && fs.existsSync(subPath)) {
                if (options.dryRun) {
                    console.log(`   [DRY-RUN] Sparse-checkout de "${sub.name}" : ${sub.sparse.length} motif(s).`);
                } else {
                    const args = sub.sparse.map(p => `"${p}"`).join(' ');
                    exec(`git sparse-checkout set --no-cone ${args}`, subPath);
                    console.log(`   ✅ Sparse-checkout configuré pour le sous-module "${sub.name}".`);
                }
            }
        });
    }

    // 3. Réconciliation du README.md
    const readmePath = path.join(absWorkspace, 'README.md');
    const skillsListMd = (entry.skills && entry.skills.length > 0)
        ? entry.skills.map(s => `- \`/${s}\``).join('\n')
        : '*Aucune compétence assignée.*';
    const rulesListMd = (entry.rules && entry.rules.length > 0)
        ? entry.rules.map(r => `- \`${r}\``).join('\n')
        : '*Aucune règle assignée.*';

    let sharedSubMd = '';
    if (entry.shared_submodules && entry.shared_submodules.length > 0) {
        sharedSubMd = `\n---\n\n## 3. Sous-Modules Partagés\n` +
            entry.shared_submodules.map(s => `- **${s.name}** (\`${s.path}/\`) : pointant sur \`${s.repository}\``).join('\n');
    }

    const expectedReadmeContent = `# Agent IA — ${agentName}

Ce répertoire constitue l'espace de travail officiel de l'agent **${agentName}** de Spartel Academy.

---

## 1. Compétences Actives (\`.agents/skills/\`)
${skillsListMd}

---

## 2. Règles de Gouvernance (\`.agents/rules/\`)
Les règles de gouvernance sont extraites automatiquement par Git Sparse-Checkout :
${rulesListMd}
${sharedSubMd}

---

## 4. Commandes de Gestion & Synchronisation (skills-dev)
- **Menu interactif :** \`node skills-dev.cjs\`
- **Synchroniser avec agents/*.yml :** \`node skills-dev.cjs sync\`
- **Prévisualiser la synchronisation :** \`node skills-dev.cjs sync --dry-run\`
- **Valider la conformité des compétences :** \`node skills-dev.cjs validate\`
`;

    if (options.dryRun) {
        console.log(`   [DRY-RUN] README.md contrôlé (non réécrit).`);
    } else {
        fs.writeFileSync(readmePath, expectedReadmeContent, 'utf8');
        console.log(`   ✅ README.md local réconcilié avec les compétences et règles d'agents/*.yml.`);
    }

    // 4. Auto-pull optionnel
    if (options.autoPull && !options.dryRun) {
        try {
            console.log(`   📥 Mise à jour du sous-module .agents via git pull origin main...`);
            exec('git pull origin main', agentsSubmodule);
            console.log(`   ✅ Sous-module .agents à jour.`);
        } catch (err) {
            console.warn(`   ⚠️ Attention lors du pull : ${err.message}`);
        }
    }

    console.log(`✨ Agent "${agentName}" synchronisé avec succès !`);
    return true;
}

function syncAllAgents(options = { dryRun: false, autoPull: false }) {
    const registry = loadRegistry();
    console.log(`\n🚀 [SYNCHRONISATION GLOBALE] Analyse de ${registry.length} agents...`);

    let count = 0;
    registry.forEach(entry => {
        const absWorkspace = resolveWorkspace(entry.workspace, WORKBENCH_ROOT);
        const agentsSubmodule = path.join(absWorkspace, '.agents');
        if (entry.status === 'active' || fs.existsSync(agentsSubmodule)) {
            syncAgent(entry.agent, options);
            count++;
        } else {
            console.log(`ℹ️ [Ignoré] ${entry.name} (${entry.status}, pas de sous-module .agents physique)`);
        }
    });

    console.log(`\n✨ Synchronisation globale achevée : ${count} agent(s) traité(s).\n`);
}

function main() {
    const args = process.argv.slice(2);
    if (args.includes('--help') || args.includes('-h')) {
        console.log(`
Usage : node sync-agent.cjs [agent-name|path|--all] [--dry-run] [--pull]

Description :
  Synchronise l'espace de travail d'un agent avec les définitions d'agents/*.yml :
  - Ajuste le sparse-checkout des règles directes et des compétences.
  - Initialise et configure les sous-modules partagés (shared_submodules).
  - Réconcilie le README.md de l'agent.
`);
        process.exit(0);
    }

    const isDryRun = args.includes('--dry-run');
    const isAutoPull = args.includes('--pull');
    const target = args.find(a => !a.startsWith('--')) || CTX.agentName || '--all';

    try {
        if (target === '--all') {
            syncAllAgents({ dryRun: isDryRun, autoPull: isAutoPull });
        } else {
            syncAgent(target, { dryRun: isDryRun, autoPull: isAutoPull });
        }
    } catch (err) {
        console.error(`\n❌ ERREUR : ${err.message}`);
        process.exit(1);
    }
}

if (require.main === module) {
    main();
}

module.exports = {
    syncAgent,
    syncAllAgents
};
