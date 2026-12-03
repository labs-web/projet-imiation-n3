#!/usr/bin/env node
/**
 * uninstall-skill.cjs — Action unitaire de désinstallation d'un skill d'un agent
 * Retire le motif du Git Sparse-Checkout dans le sous-module .agents.
 * Encodage strict : UTF-8 sans BOM.
 */

const fs = require('fs');
const path = require('path');
const {
    resolveWorkspace,
    CTX,
    WORKBENCH_ROOT,
    getAgentPatterns,
    setAgentPatterns
} = require('./common.cjs');

function uninstallSkill(targetAgentPath, skillName) {
    const absPath = resolveWorkspace(targetAgentPath || CTX.agentPath, WORKBENCH_ROOT);
    const agentsSubmodule = path.join(absPath, '.agents');

    if (!fs.existsSync(agentsSubmodule)) {
        console.error(`❌ Dossier .agents introuvable dans : ${absPath}`);
        return false;
    }

    const currentPatterns = getAgentPatterns(absPath);
    const pattern = `/skills/${skillName}/**`;

    if (!currentPatterns.includes(pattern)) {
        console.log(`ℹ️ Le skill "${skillName}" n'est pas actif dans ${absPath}.`);
        return true;
    }

    const updatedPatterns = currentPatterns.filter(p => p !== pattern);
    setAgentPatterns(absPath, updatedPatterns);
    console.log(`✅ Skill "${skillName}" désinstallé avec succès de ${absPath} !`);
    return true;
}

function main() {
    const args = process.argv.slice(2);
    if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
        console.log(`
Usage : node uninstall-skill.cjs [target-path] <skill-name>

Description :
  Désinstalle une compétence de l'agent en la retirant du Git Sparse-Checkout.
  Si target-path est omis et la commande exécutée dans un agent, utilise l'agent courant.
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
        console.error('❌ Paramètres manquants. Syntaxe : node uninstall-skill.cjs [target-path] <skill-name>');
        process.exit(1);
    }

    try {
        uninstallSkill(targetPath, skillName);
    } catch (err) {
        console.error(`\n❌ ERREUR : ${err.message}`);
        process.exit(1);
    }
}

if (require.main === module) {
    main();
}

module.exports = {
    uninstallSkill
};
