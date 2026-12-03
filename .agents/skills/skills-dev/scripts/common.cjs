#!/usr/bin/env node
/**
 * common.cjs — Utilitaires transversaux pour skills-dev
 * Gère la détection de contexte, la portabilité multi-lecteurs (D:, E:),
 * le registre modulaire YAML agents/*.yml et l'exécution de commandes Git.
 * Encodage strict : UTF-8 sans BOM.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function exec(cmd, cwd) {
    try {
        return execSync(cmd, { cwd, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trim();
    } catch (err) {
        throw new Error(`Échec commande : ${cmd}\n${err.stderr ? err.stderr.trim() : err.message}`);
    }
}

// 1. Détection dynamique de la racine ai-workbench
function findWorkbenchRoot(startDir) {
    let cur = path.resolve(startDir);
    while (cur !== path.dirname(cur)) {
        if (fs.existsSync(path.join(cur, 'skills')) && fs.existsSync(path.join(cur, 'rules')) && (fs.existsSync(path.join(cur, 'fiche-poste')) || fs.existsSync(path.join(cur, 'agents')) || fs.existsSync(path.join(cur, 'agents.json')))) {
            return cur;
        }
        cur = path.dirname(cur);
    }
    // Si exécuté depuis un sous-module .agents
    const subAgentsCandidate = path.join(startDir, '.agents');
    if (fs.existsSync(subAgentsCandidate) && (fs.existsSync(path.join(subAgentsCandidate, 'fiche-poste')) || fs.existsSync(path.join(subAgentsCandidate, 'agents')) || fs.existsSync(path.join(subAgentsCandidate, 'agents.json')))) {
        return subAgentsCandidate;
    }
    // Si exécuté depuis un dossier frère ai-workbench
    const siblingCandidate = path.resolve(startDir, '..', 'ai-workbench');
    if (fs.existsSync(siblingCandidate) && (fs.existsSync(path.join(siblingCandidate, 'fiche-poste')) || fs.existsSync(path.join(siblingCandidate, 'agents')) || fs.existsSync(path.join(siblingCandidate, 'agents.json')))) {
        return siblingCandidate;
    }
    return path.resolve(startDir, '..', '..', '..');
}

// 2. Résolution portable de chemin multi-lecteurs (D:, E:, etc.)
function resolveWorkspace(rawPath, workbenchRoot) {
    if (!rawPath) return workbenchRoot;
    if (!path.isAbsolute(rawPath)) {
        return path.resolve(workbenchRoot, rawPath);
    }
    const currentDrive = path.parse(workbenchRoot).root;
    const pathDrive = path.parse(rawPath).root;
    if (pathDrive && currentDrive && pathDrive.toLowerCase() !== currentDrive.toLowerCase()) {
        const relativeFromDrive = rawPath.substring(pathDrive.length);
        return path.join(currentDrive, relativeFromDrive);
    }
    return path.normalize(rawPath);
}

// 3. Détection contextuelle d'exécution
function detectContext() {
    const cwd = process.cwd();

    // Cas 1 : Exécution depuis le Hub ai-workbench
    if (fs.existsSync(path.join(cwd, 'skills')) && fs.existsSync(path.join(cwd, 'rules')) && (fs.existsSync(path.join(cwd, 'fiche-poste')) || fs.existsSync(path.join(cwd, 'agents')) || fs.existsSync(path.join(cwd, 'agents.json')))) {
        return {
            isHub: true,
            workbenchRoot: cwd,
            agentPath: null,
            agentName: null
        };
    }

    // Cas 2 : Exécution depuis un workspace agent
    if (fs.existsSync(path.join(cwd, '.agents'))) {
        const wbRoot = findWorkbenchRoot(cwd);
        const agentName = path.basename(cwd);
        return {
            isHub: false,
            workbenchRoot: wbRoot,
            agentPath: cwd,
            agentName: agentName
        };
    }

    // Cas 3 : Exécution depuis le script lui-même
    const wbRoot = findWorkbenchRoot(__dirname);
    return {
        isHub: true,
        workbenchRoot: wbRoot,
        agentPath: null,
        agentName: null
    };
}

const CTX = detectContext();
const WORKBENCH_ROOT = CTX.workbenchRoot;
const SKILLS_ROOT = path.join(WORKBENCH_ROOT, 'skills');
const RULES_ROOT = path.join(WORKBENCH_ROOT, 'rules');
const FICHE_POSTE_DIR = fs.existsSync(path.join(WORKBENCH_ROOT, 'fiche-poste')) 
    ? path.join(WORKBENCH_ROOT, 'fiche-poste') 
    : path.join(WORKBENCH_ROOT, 'agents');
const AGENTS_DIR = FICHE_POSTE_DIR;
const REGISTRY_PATH = path.join(WORKBENCH_ROOT, 'agents.json');
const VALIDATE_SCRIPT = path.join(SKILLS_ROOT, 'skills-dev', 'scripts', 'validate-skills.cjs');
const SUBMODULE_URL = 'https://github.com/spartelskills/ai-workbench.git';

// 4. Utilitaires YAML légers natifs (zéro dépendance npm)
function parseYaml(str) {
    const lines = str.replace(/\r\n/g, '\n').split('\n');
    const result = {};
    let currentKey = null;
    let currentObjInList = null;
    let inMultiLine = false;
    let multiLineType = null;
    let multiLineIndent = 0;
    let multiLineText = [];

    for (let i = 0; i < lines.length; i++) {
        const rawLine = lines[i];
        const trimmed = rawLine.trim();

        if (inMultiLine) {
            const lineIndent = rawLine.search(/\S/);
            if (lineIndent >= multiLineIndent && trimmed !== '') {
                multiLineText.push(trimmed);
                continue;
            } else if (trimmed === '') {
                continue;
            } else {
                result[currentKey] = multiLineType === '>-' ? multiLineText.join(' ') : multiLineText.join('\n');
                inMultiLine = false;
                multiLineText = [];
                currentKey = null;
            }
        }

        if (trimmed.startsWith('#') || trimmed === '') continue;

        const topKeyMatch = rawLine.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
        if (topKeyMatch) {
            currentKey = topKeyMatch[1];
            const val = topKeyMatch[2].trim();
            currentObjInList = null;

            if (val === '>-' || val === '|') {
                inMultiLine = true;
                multiLineType = val;
                multiLineIndent = 2;
                multiLineText = [];
            } else if (val === '') {
                // Sera une liste ou un objet
            } else {
                let cleanVal = val;
                if ((cleanVal.startsWith('"') && cleanVal.endsWith('"')) || (cleanVal.startsWith("'") && cleanVal.endsWith("'"))) {
                    cleanVal = cleanVal.slice(1, -1);
                }
                result[currentKey] = cleanVal;
            }
            continue;
        }

        const listItemMatch = rawLine.match(/^\s{2}-\s*(.*)$/);
        if (listItemMatch && currentKey) {
            if (!Array.isArray(result[currentKey])) {
                result[currentKey] = [];
            }
            const itemVal = listItemMatch[1].trim();
            const objKeyVal = itemVal.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
            if (objKeyVal) {
                let v = objKeyVal[2].trim();
                if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
                currentObjInList = { [objKeyVal[1]]: v };
                result[currentKey].push(currentObjInList);
            } else {
                let v = itemVal;
                if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
                result[currentKey].push(v);
                currentObjInList = null;
            }
            continue;
        }

        const listObjPropMatch = rawLine.match(/^\s{4}([a-zA-Z0-9_-]+):\s*(.*)$/);
        if (listObjPropMatch && currentObjInList) {
            let v = listObjPropMatch[2].trim();
            if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
            currentObjInList[listObjPropMatch[1]] = v;
            continue;
        }
    }

    if (inMultiLine && currentKey) {
        result[currentKey] = multiLineType === '>-' ? multiLineText.join(' ') : multiLineText.join('\n');
    }

    return result;
}

function dumpYaml(obj) {
    const lines = [];
    for (const [key, val] of Object.entries(obj)) {
        if (val === undefined || val === null || key.startsWith('_')) continue;

        if (typeof val === 'string') {
            if (val.includes('\n') || val.length > 80) {
                lines.push(`${key}: >-`);
                const words = val.split(' ');
                let curLine = '  ';
                for (const w of words) {
                    if ((curLine + ' ' + w).length > 80) {
                        lines.push(curLine);
                        curLine = '  ' + w;
                    } else {
                        curLine += (curLine === '  ' ? '' : ' ') + w;
                    }
                }
                if (curLine.trim()) lines.push(curLine);
            } else {
                if (val.includes(':') || val.includes('#') || val.includes('"') || val.includes("'")) {
                    lines.push(`${key}: "${val.replace(/"/g, '\\"')}"`);
                } else {
                    lines.push(`${key}: ${val}`);
                }
            }
        } else if (Array.isArray(val)) {
            lines.push(`${key}:`);
            for (const item of val) {
                if (typeof item === 'string') {
                    if (item.includes(':') || item.includes('#') || item.includes('"') || item.includes("'")) {
                        lines.push(`  - "${item.replace(/"/g, '\\"')}"`);
                    } else {
                        lines.push(`  - ${item}`);
                    }
                } else if (typeof item === 'object' && item !== null) {
                    const entries = Object.entries(item);
                    if (entries.length > 0) {
                        const [firstK, firstV] = entries[0];
                        lines.push(`  - ${firstK}: "${firstV}"`);
                        for (let j = 1; j < entries.length; j++) {
                            const [k, v] = entries[j];
                            lines.push(`    ${k}: "${v}"`);
                        }
                    }
                }
            }
        }
    }
    return lines.join('\n') + '\n';
}

// 5. Gestion du registre (agents/*.yml ou fiche-poste/*.yml)
function loadRegistry() {
    if (fs.existsSync(AGENTS_DIR)) {
        const files = fs.readdirSync(AGENTS_DIR).filter(f => f.match(/^[0-9]{2}-agent-.*\.ya?ml$/));
        files.sort();
        if (files.length > 0) {
            return files.map(file => {
                const filePath = path.join(AGENTS_DIR, file);
                const content = fs.readFileSync(filePath, 'utf8');
                const data = parseYaml(content);
                data._file = file;
                return data;
            });
        }
    }
    if (fs.existsSync(REGISTRY_PATH)) {
        return JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf8'));
    }
    throw new Error(`Répertoire agents introuvable : ${AGENTS_DIR}`);
}

function saveRegistry(registry) {
    if (!fs.existsSync(AGENTS_DIR)) {
        fs.mkdirSync(AGENTS_DIR, { recursive: true });
    }
    registry.forEach(agent => {
        let filename = agent._file;
        if (!filename) {
            filename = `${agent.name || agent.agent}.yml`;
        }
        const filePath = path.join(AGENTS_DIR, filename);
        fs.writeFileSync(filePath, dumpYaml(agent), 'utf8');
    });
}

function saveAgent(agentData, customFilename) {
    if (!fs.existsSync(AGENTS_DIR)) {
        fs.mkdirSync(AGENTS_DIR, { recursive: true });
    }
    const filename = customFilename || agentData._file || `${agentData.name || agentData.agent}.yml`;
    const filePath = path.join(AGENTS_DIR, filename);
    fs.writeFileSync(filePath, dumpYaml(agentData), 'utf8');
}

function findAgentEntry(registry, identifier) {
    const id = (identifier || '').toLowerCase();
    return registry.find(a => {
        const aName = (a.name || '').toLowerCase();
        const aAgent = (a.agent || '').toLowerCase();
        const aWorkspace = resolveWorkspace(a.workspace || '', WORKBENCH_ROOT).toLowerCase();
        const targetResolved = resolveWorkspace(id, WORKBENCH_ROOT).toLowerCase();
        return aAgent === id || aName === id || aAgent === `agent-${id}` || aName === `agent-${id}` || aWorkspace === targetResolved;
    });
}

function getAvailableSkills() {
    if (!fs.existsSync(SKILLS_ROOT)) return [];
    return fs.readdirSync(SKILLS_ROOT).filter(f => {
        const full = path.join(SKILLS_ROOT, f);
        return fs.statSync(full).isDirectory() && fs.existsSync(path.join(full, 'SKILL.md'));
    });
}

function getAgentPatterns(agentDir) {
    const agentsSubmodule = path.join(agentDir, '.agents');
    if (!fs.existsSync(agentsSubmodule)) {
        throw new Error(`Dossier .agents introuvable dans ${agentDir}`);
    }
    const raw = exec('git sparse-checkout list', agentsSubmodule);
    return raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
}

function setAgentPatterns(agentDir, patterns) {
    const agentsSubmodule = path.join(agentDir, '.agents');
    const args = patterns.map(p => `"${p}"`).join(' ');
    exec(`git sparse-checkout set --no-cone ${args}`, agentsSubmodule);
}

module.exports = {
    exec,
    findWorkbenchRoot,
    resolveWorkspace,
    detectContext,
    CTX,
    WORKBENCH_ROOT,
    SKILLS_ROOT,
    RULES_ROOT,
    FICHE_POSTE_DIR,
    AGENTS_DIR,
    REGISTRY_PATH,
    VALIDATE_SCRIPT,
    SUBMODULE_URL,
    parseYaml,
    dumpYaml,
    loadRegistry,
    saveRegistry,
    saveAgent,
    findAgentEntry,
    getAvailableSkills,
    getAgentPatterns,
    setAgentPatterns
};
