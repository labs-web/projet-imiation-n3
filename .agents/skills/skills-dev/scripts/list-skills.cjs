#!/usr/bin/env node
/**
 * list-skills.cjs — Action unitaire d'inventaire des compétences
 * Compare les compétences disponibles dans le Hub central et celles actives dans l'agent.
 * Encodage strict : UTF-8 sans BOM.
 */

const fs = require('fs');
const path = require('path');
const {
    resolveWorkspace,
    CTX,
    WORKBENCH_ROOT,
    getAvailableSkills,
    getAgentPatterns
} = require('./common.cjs');

function listSkills(targetAgentPath = null) {
    const hubSkills = getAvailableSkills();
    console.log(`\n📦 Compétences disponibles dans le Hub central (${hubSkills.length}) :`);
    hubSkills.forEach(s => console.log(`   - /${s}`));

    const target = targetAgentPath || CTX.agentPath;
    if (target) {
        const absPath = resolveWorkspace(target, WORKBENCH_ROOT);
        const agentsSubmodule = path.join(absPath, '.agents');
        if (fs.existsSync(agentsSubmodule)) {
            const patterns = getAgentPatterns(absPath);
            const activeSkills = patterns
                .filter(p => p.startsWith('/skills/') && p.endsWith('/**'))
                .map(p => p.replace('/skills/', '').replace('/**', ''));
            const activeRules = patterns
                .filter(p => p.startsWith('/rules/'))
                .map(p => p.replace('/rules/', ''));

            console.log(`\n🤖 Workspace Agent : ${absPath}`);
            console.log(`   Compétences actives (${activeSkills.length}) :`);
            if (activeSkills.length === 0) {
                console.log(`   (Aucune compétence active via sparse-checkout)`);
            } else {
                activeSkills.forEach(s => console.log(`   - /${s}`));
            }

            console.log(`   Règles actives (${activeRules.length}) :`);
            activeRules.forEach(r => console.log(`   - ${r}`));
        } else {
            console.log(`\nℹ️ Aucun sous-module .agents détecté dans : ${absPath}`);
        }
    }
    console.log('');
}

function main() {
    const args = process.argv.slice(2);
    if (args.includes('--help') || args.includes('-h')) {
        console.log(`
Usage : node list-skills.cjs [target-path]

Description :
  Liste les compétences disponibles dans le Hub central et celles actives dans l'agent cible.
`);
        process.exit(0);
    }

    const targetPath = args[0] || CTX.agentPath || null;
    try {
        listSkills(targetPath);
    } catch (err) {
        console.error(`\n❌ ERREUR : ${err.message}`);
        process.exit(1);
    }
}

if (require.main === module) {
    main();
}

module.exports = {
    listSkills
};
