#!/usr/bin/env node
/**
 * create-skill.cjs — Action unitaire de création d'une nouvelle compétence
 * 1. Génère un squelette conforme (SKILL.md <= 80 lig., resources/).
 * 2. Déclenche automatiquement le relais agent-dev pour :
 *    - Inscrire le skill dans la fiche de poste de l'agent (skills:)
 *    - Synchroniser vers le Hub central ai-workbench si créé depuis un agent
 *    - Configurer le Git Sparse-Checkout
 * Encodage strict : UTF-8 sans BOM.
 */

const fs = require('fs');
const path = require('path');
const {
    SKILLS_ROOT,
    WORKBENCH_ROOT,
    CTX
} = require('./common.cjs');

function createSkill(skillName, isHub = true, agentPath = null) {
    if (!skillName || !/^[a-z0-9-]+$/.test(skillName)) {
        console.error('❌ Le nom du skill doit être en minuscules avec tirets (ex: code-auditor).');
        return false;
    }

    let targetDir;
    let resolvedAgentPath = agentPath;

    // Détection si on est dans un agent opérationnel
    if (!isHub && !resolvedAgentPath && CTX.agentPath) {
        resolvedAgentPath = CTX.agentPath;
    }

    if (isHub && !resolvedAgentPath) {
        targetDir = path.join(SKILLS_ROOT, skillName);
    } else {
        const base = resolvedAgentPath ? path.resolve(resolvedAgentPath) : process.cwd();
        targetDir = path.join(base, '.agents', 'skills', skillName);
    }

    if (fs.existsSync(targetDir)) {
        console.error(`❌ Le dossier du skill existe déjà : ${targetDir}`);
        return false;
    }

    fs.mkdirSync(path.join(targetDir, 'resources'), { recursive: true });

    const skillMdContent = `---
name: ${skillName}
description: Description opérationnelle concise de la compétence ${skillName}.
version: 1.0.0
---

# 1. Mission
Rôle et mission de la compétence dans l'écosystème Spartel Academy.

# 2. Déclenchement & Limites
- **Activer :** /${skillName}, mots-clés déclencheurs.
- **Ne PAS activer :** Tâches hors périmètre.

# 3. Règles Inviolables
1. **Règle 1 :** Directive essentielle.
2. **Encodage Strict :** UTF-8 sans BOM.

# 4. Procédure d'Exécution Pas-à-Pas
1. **Étape 1 :** Initialisation.
2. **Étape 2 :** Réalisation.
3. **Étape 3 :** Contrôle de conformité.
`;

    fs.writeFileSync(path.join(targetDir, 'SKILL.md'), skillMdContent, 'utf8');
    console.log(`✨ Skill "${skillName}" créé avec succès dans : ${targetDir}`);

    // Relais automatique vers agent-dev pour enregistrement complet
    try {
        const installSkillScript = path.join(__dirname, 'install-skill.cjs');
        if (fs.existsSync(installSkillScript)) {
            const { installSkill } = require(installSkillScript);
            if (resolvedAgentPath || (!isHub && CTX.agentPath)) {
                console.log(`\n🔗 [RELAIS AGENT-DEV] Enregistrement automatique du skill dans l'agent...`);
                installSkill(resolvedAgentPath || CTX.agentPath, skillName);
            }
        }
    } catch (e) {
        console.warn(`ℹ️ Relais automatique agent-dev non exécuté : ${e.message}`);
    }

    return true;
}

function main() {
    const args = process.argv.slice(2);
    if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
        console.log(`
Usage : node create-skill.cjs <skill-name> [--hub | --agent <path>]

Description :
  1. Génère l'arborescence d'une nouvelle compétence conforme aux standards :
     - SKILL.md (frontmatter complet, <= 80 lignes).
     - resources/ pour gabarits et modèles.
  2. Si exécuté pour un agent, relaie automatiquement vers agent-dev pour :
     - Inscrire le skill dans le tableau skills: de la fiche de poste.
     - Synchroniser vers le Hub central ai-workbench.
     - Configurer le Git Sparse-Checkout dans .agents/.
`);
        process.exit(0);
    }

    const skillName = args[0];
    const isHub = !args.includes('--agent') && CTX.isHub;
    const agentIdx = args.indexOf('--agent');
    const agentPath = agentIdx !== -1 ? args[agentIdx + 1] : null;

    try {
        createSkill(skillName, isHub, agentPath);
    } catch (err) {
        console.error(`\n❌ ERREUR : ${err.message}`);
        process.exit(1);
    }
}

if (require.main === module) {
    main();
}

module.exports = {
    createSkill
};
