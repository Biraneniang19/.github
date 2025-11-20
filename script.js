// Matrix background effect
const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?';
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#0f0';
    ctx.font = fontSize + 'px monospace';
    
    for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 35);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Terminal functionality
const terminal = document.getElementById('terminal');
const startHackBtn = document.getElementById('startHack');
const resetBtn = document.getElementById('resetBtn');
const progressContainer = document.getElementById('progressContainer');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');

let attempts = 0;
let cracked = 0;
let isHacking = false;

const targets = [
    'FBI Database',
    'Pentagon Mainframe',
    'CIA Encrypted Files',
    'NSA Surveillance System',
    'Bank Security Protocol',
    'Government Server',
    'Military Network',
    'Corporate Firewall',
    'Satellite Control System',
    'Nuclear Facility Access'
];

const hackingMessages = [
    'Scanning network topology...',
    'Identifying vulnerabilities...',
    'Bypassing firewall protocols...',
    'Injecting payload...',
    'Establishing backdoor connection...',
    'Decrypting security keys...',
    'Brute forcing authentication...',
    'Exploiting buffer overflow...',
    'Escalating privileges...',
    'Accessing root directory...',
    'Downloading classified data...',
    'Covering digital footprints...',
    'Erasing access logs...',
    'Connection secured via TOR...',
    'Using proxy chain...',
    'Spoofing MAC address...',
    'Tunneling through VPN...',
    'Cracking RSA encryption...',
    'Analyzing packet streams...',
    'Intercepting authentication tokens...'
];

function addTerminalLine(text, className = '') {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    
    const prompt = document.createElement('span');
    prompt.className = 'prompt';
    prompt.textContent = 'root@anonymous:~#';
    
    const command = document.createElement('span');
    command.className = `command ${className}`;
    command.textContent = text;
    
    line.appendChild(prompt);
    line.appendChild(command);
    terminal.appendChild(line);
    terminal.scrollTop = terminal.scrollHeight;
}

function typeText(text, className = '', delay = 30) {
    return new Promise((resolve) => {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        
        const prompt = document.createElement('span');
        prompt.className = 'prompt';
        prompt.textContent = 'root@anonymous:~#';
        
        const command = document.createElement('span');
        command.className = `command ${className}`;
        
        line.appendChild(prompt);
        line.appendChild(command);
        terminal.appendChild(line);
        
        let i = 0;
        const interval = setInterval(() => {
            if (i < text.length) {
                command.textContent += text[i];
                terminal.scrollTop = terminal.scrollHeight;
                i++;
            } else {
                clearInterval(interval);
                resolve();
            }
        }, delay);
    });
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function updateStats() {
    document.getElementById('attempts').textContent = attempts;
    document.getElementById('cracked').textContent = cracked;
    const rate = attempts > 0 ? Math.round((cracked / attempts) * 100) : 0;
    document.getElementById('successRate').textContent = rate + '%';
}

function updateProgress(percent) {
    progressFill.style.width = percent + '%';
    progressText.textContent = percent + '%';
}

async function simulateHacking() {
    if (isHacking) return;
    
    isHacking = true;
    attempts++;
    startHackBtn.disabled = true;
    
    const target = targets[Math.floor(Math.random() * targets.length)];
    
    await sleep(300);
    await typeText('═══════════════════════════════════════', 'info');
    await typeText(`TARGET: ${target}`, 'warning');
    await typeText('═══════════════════════════════════════', 'info');
    await sleep(200);
    
    progressContainer.style.display = 'block';
    updateProgress(0);
    
    const numSteps = 8 + Math.floor(Math.random() * 5);
    const progressStep = 100 / numSteps;
    
    for (let i = 0; i < numSteps; i++) {
        const message = hackingMessages[Math.floor(Math.random() * hackingMessages.length)];
        await typeText(message, '', 20);
        await sleep(300 + Math.random() * 400);
        
        const currentProgress = Math.min(Math.round((i + 1) * progressStep), 100);
        updateProgress(currentProgress);
    }
    
    await sleep(500);
    
    const success = Math.random() > 0.3;
    
    if (success) {
        cracked++;
        await typeText('', '');
        await typeText('✓ ACCESS GRANTED', 'success');
        await typeText(`✓ ${target} COMPROMISED`, 'success');
        await typeText('✓ Data extraction complete', 'success');
        await typeText('✓ Connection terminated', 'success');
        
        const password = generatePassword();
        await sleep(300);
        await typeText('', '');
        await typeText(`CREDENTIALS OBTAINED:`, 'info');
        await typeText(`Username: admin_${Math.floor(Math.random() * 9999)}`, 'info');
        await typeText(`Password: ${password}`, 'info');
        await typeText(`Access Level: ROOT`, 'info');
    } else {
        await typeText('', '');
        await typeText('✗ INTRUSION DETECTED', 'error');
        await typeText('✗ Firewall activated', 'error');
        await typeText('✗ Connection blocked', 'error');
        await typeText('! Initiating emergency disconnect...', 'warning');
    }
    
    await sleep(500);
    await typeText('═══════════════════════════════════════', 'info');
    await typeText('', '');
    
    updateStats();
    progressContainer.style.display = 'none';
    startHackBtn.disabled = false;
    isHacking = false;
}

function generatePassword() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < 16; i++) {
        password += chars[Math.floor(Math.random() * chars.length)];
    }
    return password;
}

function resetTerminal() {
    terminal.innerHTML = '';
    addTerminalLine('System initialized...');
    addTerminalLine('Secure connection established...');
    addTerminalLine('Anonymous mode: ACTIVE');
    addTerminalLine('Ready for operations...');
    addTerminalLine('');
    progressContainer.style.display = 'none';
}

// Event listeners
startHackBtn.addEventListener('click', simulateHacking);
resetBtn.addEventListener('click', resetTerminal);

// Initialize terminal
window.addEventListener('load', async () => {
    await sleep(500);
    await typeText('Initializing Anonymous Terminal v3.7.1...', 'info', 40);
    await sleep(300);
    await typeText('Loading encryption modules...', '', 30);
    await sleep(200);
    await typeText('Establishing secure connection...', '', 30);
    await sleep(200);
    await typeText('Routing through TOR network...', '', 30);
    await sleep(300);
    await typeText('✓ Connection secured', 'success', 30);
    await sleep(200);
    await typeText('✓ Identity masked', 'success', 30);
    await sleep(200);
    await typeText('✓ All systems operational', 'success', 30);
    await sleep(500);
    await typeText('', '');
    await typeText('═══════════════════════════════════════', 'info');
    await typeText('WELCOME TO ANONYMOUS OPERATIONS', 'warning');
    await typeText('═══════════════════════════════════════', 'info');
    await typeText('', '');
    await typeText('Type of operations available:', 'info');
    await typeText('• Network infiltration', '');
    await typeText('• Database exploitation', '');
    await typeText('• Security bypass', '');
    await typeText('• Data extraction', '');
    await typeText('', '');
    await typeText('Click "INITIATE BREACH" to begin...', 'warning');
    await typeText('', '');
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !isHacking) {
        simulateHacking();
    }
    if (e.key === 'Escape') {
        resetTerminal();
    }
});

// Add glitch effect to title occasionally
setInterval(() => {
    if (Math.random() > 0.95) {
        const title = document.querySelector('h1');
        title.style.animation = 'none';
        setTimeout(() => {
            title.style.animation = 'glitch 3s infinite';
        }, 10);
    }
}, 3000);
