#!/usr/bin/env node
/**
 * skills-dev.cjs — Menu interactif et dispatcheur central de commandes (skills-dev)
 * Orchestre les scripts unitaires : sync-agent, install-skill, uninstall-skill,
 * create-skill, list-skills, validate-skills.
 * Encodage strict : UTF-8 sans BOM.
 */

const readline = require('readline');
const {
    CTX,
    WORKBENCH_ROOT,
    SKILLS_ROOT,
    VALIDATE_SCRIPT,
    exec
} = require('./common.cjs');

const { syncAgent, syncAllAgents } = require('./sync-agent.cjs');
const { installSkill } = require('./install-skill.cjs');
const { uninstallSkill } = require('./uninstall-skill.cjs');
const { createSkill } = require('./create-skill.cjs');
const { listSkills } = require('./list-skills.cjs');

function validateSkills(targetPath) {
    const p = targetPath || WORKBENCH_ROOT;
    console.log(`\n🔍 Lancement de l'audit statique déterministe sur : "${p}"`);
    try {
        const out = exec(`node "${VALIDATE_SCRIPT}" "${p}"`, WORKBENCH_ROOT);
        console.log(out);
    } catch (err) {
        console.error(err.message);
    }
}

function showMenu() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    console.log(`\n=====================================================`);
    console.log(`   🛠️  GESTIONNAIRE DE COMPÉTENCES IA (skills-dev)`);
    console.log(`=====================================================`);
    if (CTX.isHub) {
        console.log(`  Mode : Hub central ai-workbench`);
        console.log(`  Racine : ${WORKBENCH_ROOT}`);
        console.log(`=====================================================`);
        console.log(`  1. Synchroniser tous les agents actifs avec agents/*.yml`);
        console.log(`  2. Synchroniser un agent spécifique`);
        console.log(`  3. Lister toutes les compétences du Hub`);
        console.log(`  4. Créer un nouveau skill dans le Hub`);
        console.log(`  5. Valider la conformité des skills (Audit statique)`);
        console.log(`  0. Quitter`);
        console.log(`=====================================================`);
        rl.question('Choisissez une option [0-5] : ', (answer) => {
            rl.close();
            const choice = answer.trim();
            if (choice === '1') {
                syncAllAgents();
            } else if (choice === '2') {
                const rl2 = readline.createInterface({ input: process.stdin, output: process.stdout });
                rl2.question('Nom ou chemin de l\'agent : ', (name) => {
                    rl2.close();
                    if (name.trim()) syncAgent(name.trim());
                });
            } else if (choice === '3') {
                listSkills();
            } else if (choice === '4') {
                const rl2 = readline.createInterface({ input: process.stdin, output: process.stdout });
                rl2.question('Nom du nouveau skill (ex: code-auditor) : ', (name) => {
                    rl2.close();
                    if (name.trim()) createSkill(name.trim(), true);
                });
            } else if (choice === '5') {
                validateSkills();
            } else {
                console.log('Au revoir !');
            }
        });
    } else {
        console.log(`  Agent actif détecté : ${CTX.agentName}`);
        console.log(`  Workspace : ${CTX.agentPath}`);
        console.log(`  Hub SSOT  : ${WORKBENCH_ROOT}`);
        console.log(`=====================================================`);
        console.log(`  1. Synchroniser cet agent avec agents/*.yml (Sparse & README)`);
        console.log(`  2. Lister les compétences (Hub & cet agent)`);
        console.log(`  3. Installer un skill du Hub dans cet agent`);
        console.log(`  4. Désinstaller un skill de cet agent`);
        console.log(`  5. Créer un nouveau skill (Hub central ou local)`);
        console.log(`  6. Valider la conformité des skills (Audit statique)`);
        console.log(`  0. Quitter`);
        console.log(`=====================================================`);
        rl.question('Choisissez une option [0-6] : ', (answer) => {
            rl.close();
            const choice = answer.trim();
            if (choice === '1') {
                syncAgent(CTX.agentName);
            } else if (choice === '2') {
                listSkills(CTX.agentPath);
            } else if (choice === '3') {
                const rl2 = readline.createInterface({ input: process.stdin, output: process.stdout });
                rl2.question('Nom du skill à installer : ', (sName) => {
                    rl2.close();
                    if (sName.trim()) installSkill(CTX.agentPath, sName.trim());
                });
            } else if (choice === '4') {
                const rl2 = readline.createInterface({ input: process.stdin, output: process.stdout });
                rl2.question('Nom du skill à désinstaller : ', (sName) => {
                    rl2.close();
                    if (sName.trim()) uninstallSkill(CTX.agentPath, sName.trim());
                });
            } else if (choice === '5') {
                const rl2 = readline.createInterface({ input: process.stdin, output: process.stdout });
                rl2.question('Nom du skill à créer : ', (name) => {
                    rl2.close();
                    if (name.trim()) createSkill(name.trim(), false, CTX.agentPath);
                });
            } else if (choice === '6') {
                validateSkills(CTX.agentPath);
            } else {
                console.log('Au revoir !');
            }
        });
    }
}

function showHelp() {
    console.log(`
Usage : node skills-dev.cjs [commande] [options]

Si exécuté sans argument, affiche le menu interactif contextuel.

Commandes CLI directes :
  sync [agent-name|path|--all] [--dry-run] [--pull]
      Synchronise l'agent avec agents/*.yml (Sparse-Checkout, sous-modules et README.md).

  create-skill <nom> [--hub | --agent <path>]
      Crée l'arborescence d'un nouveau skill avec SKILL.md.

  install-skill [target-path] <nom-skill>
      Installe un skill du Hub dans le sous-module .agents via Sparse-Checkout.

  uninstall-skill [target-path] <nom-skill>
      Retire un skill du sous-module de l'agent.

  list-skills [target-path]
      Liste tous les skills disponibles dans le Hub et actifs dans l'agent.

  validate [path]
      Lance l'audit statique déterministe (validate-skills.cjs).
`);
}

function main() {
    const args = process.argv.slice(2);

    if (args.length === 0) {
        showMenu();
        return;
    }

    if (args.includes('--help') || args.includes('-h')) {
        showHelp();
        process.exit(0);
    }

    const command = args[0];
    const isDryRun = args.includes('--dry-run');
    const isAutoPull = args.includes('--pull');

    try {
        if (command === 'sync' || command === 'sync-agent') {
            const target = args[1] && !args[1].startsWith('--') ? args[1] : (CTX.agentName || '--all');
            if (target === '--all' || args.includes('--all')) {
                syncAllAgents({ dryRun: isDryRun, autoPull: isAutoPull });
            } else {
                syncAgent(target, { dryRun: isDryRun, autoPull: isAutoPull });
            }
        } else if (command === 'create-skill' || command === 'create') {
            const skillName = args[1];
            const isHub = !args.includes('--agent');
            const agentIdx = args.indexOf('--agent');
            const agentPath = agentIdx !== -1 ? args[agentIdx + 1] : (CTX.agentPath || null);
            createSkill(skillName, isHub, agentPath);
        } else if (command === 'install-skill' || command === 'add-skill' || command === 'install') {
            let targetPath = CTX.agentPath;
            let skillName = args[1];
            if (args.length >= 3 && !args[1].startsWith('--')) {
                targetPath = args[1];
                skillName = args[2];
            }
            if (!targetPath || !skillName) {
                console.error('❌ Syntaxe : install-skill [target-path] <nom-skill>');
                process.exit(1);
            }
            installSkill(targetPath, skillName);
        } else if (command === 'uninstall-skill' || command === 'remove-skill' || command === 'uninstall') {
            let targetPath = CTX.agentPath;
            let skillName = args[1];
            if (args.length >= 3 && !args[1].startsWith('--')) {
                targetPath = args[1];
                skillName = args[2];
            }
            if (!targetPath || !skillName) {
                console.error('❌ Syntaxe : uninstall-skill [target-path] <nom-skill>');
                process.exit(1);
            }
            uninstallSkill(targetPath, skillName);
        } else if (command === 'list-skills' || command === 'list') {
            const targetPath = args[1] || CTX.agentPath || null;
            listSkills(targetPath);
        } else if (command === 'validate') {
            const targetPath = args[1] || WORKBENCH_ROOT;
            validateSkills(targetPath);
        } else {
            console.error(`❌ Commande inconnue : "${command}"`);
            showHelp();
            process.exit(1);
        }
    } catch (err) {
        console.error(`\n❌ ERREUR : ${err.message}`);
        process.exit(1);
    }
}

main();

module.exports = {
    showMenu,
    main
};
