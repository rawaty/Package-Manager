// Package Manager & Task Runner POC - Frontend JavaScript

class PackageManagerDemo {
    constructor() {
        this.output = document.getElementById('output');
        this.stats = document.getElementById('stats');
        this.init();
    }

    init() {
        this.loadStats();
        this.setupEventListeners();
        this.displayWelcomeMessage();
    }

    setupEventListeners() {
        // Make runScript function globally available
        window.runScript = (scriptName) => this.runScript(scriptName);
    }

    displayWelcomeMessage() {
        this.updateOutput(`
🚀 Package Manager & Task Runner POC Loaded!

Available npm scripts:
• dev: Start development server
• build: Build for production
• test: Run test suite
• lint: Check code quality
• clean: Clean build artifacts
• dev:full: Run both frontend and backend

Try clicking the buttons above to simulate running these scripts!
        `, 'success');
    }

    async runScript(scriptName) {
        this.updateOutput(`$ npm run ${scriptName}\n`, 'warning');
        
        // Simulate script execution
        const scripts = {
            dev: this.simulateDevScript,
            build: this.simulateBuildScript,
            test: this.simulateTestScript,
            lint: this.simulateLintScript
        };

        if (scripts[scriptName]) {
            await scripts[scriptName].call(this);
        } else {
            this.appendOutput(`Script "${scriptName}" not found in package.json`, 'error');
        }
    }

    async simulateDevScript() {
        this.appendOutput('Starting development server...');
        await this.delay(1000);
        this.appendOutput('✓ Webpack dev server started on http://localhost:8080');
        await this.delay(500);
        this.appendOutput('✓ Backend server started on http://localhost:3000');
        await this.delay(500);
        this.appendOutput('✓ Auto-reload enabled');
        this.appendOutput('🎉 Development environment ready!', 'success');
    }

    async simulateBuildScript() {
        this.appendOutput('Building for production...');
        await this.delay(800);
        this.appendOutput('✓ Compiling SCSS to CSS...');
        await this.delay(600);
        this.appendOutput('✓ Bundling JavaScript with Webpack...');
        await this.delay(900);
        this.appendOutput('✓ Minifying assets...');
        await this.delay(400);
        this.appendOutput('✓ Build completed successfully!', 'success');
        this.appendOutput('📦 Assets ready for deployment');
    }

    async simulateTestScript() {
        this.appendOutput('Running test suite...');
        await this.delay(700);
        this.appendOutput('✓ Package manager tests: PASS');
        await this.delay(500);
        this.appendOutput('✓ Task runner tests: PASS');
        await this.delay(600);
        this.appendOutput('✓ Integration tests: PASS');
        await this.delay(400);
        this.appendOutput('🧪 All tests passed! (15/15)', 'success');
    }

    async simulateLintScript() {
        this.appendOutput('Linting JavaScript and CSS...');
        await this.delay(600);
        this.appendOutput('✓ ESLint: No issues found');
        await this.delay(400);
        this.appendOutput('✓ Stylelint: Code style is perfect');
        await this.delay(300);
        this.appendOutput('✨ Code quality check passed!', 'success');
    }

    updateOutput(text, type = '') {
        this.output.textContent = text;
        this.output.className = `output ${type}`;
    }

    appendOutput(text, type = '') {
        this.output.textContent += text + '\n';
        if (type) {
            this.output.className = `output ${type}`;
        }
        this.output.scrollTop = this.output.scrollHeight;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    loadStats() {
        const statsData = [
            { number: '3', label: 'Package Managers' },
            { number: '12', label: 'npm Scripts' },
            { number: '15', label: 'Dependencies' },
            { number: '100%', label: 'Automation' }
        ];

        this.stats.innerHTML = statsData.map(stat => `
            <div class="stat-item">
                <span class="stat-number">${stat.number}</span>
                <span class="stat-label">${stat.label}</span>
            </div>
        `).join('');
    }
}

// Package Manager Comparison Utility
class PackageManagerComparison {
    static getComparison() {
        return {
            npm: {
                pros: ['Default with Node.js', 'Largest registry', 'Most compatible'],
                cons: ['Can be slow', 'Flat node_modules', 'Security concerns'],
                commands: {
                    install: 'npm install',
                    add: 'npm install <package>',
                    remove: 'npm uninstall <package>',
                    run: 'npm run <script>'
                }
            },
            yarn: {
                pros: ['Faster than npm', 'Better caching', 'Workspaces support'],
                cons: ['Extra dependency', 'Facebook-maintained', 'Learning curve'],
                commands: {
                    install: 'yarn install',
                    add: 'yarn add <package>',
                    remove: 'yarn remove <package>',
                    run: 'yarn <script>'
                }
            },
            pnpm: {
                pros: ['Disk space efficient', 'Fast installs', 'Strict dependencies'],
                cons: ['Newer tool', 'Compatibility issues', 'Learning curve'],
                commands: {
                    install: 'pnpm install',
                    add: 'pnpm add <package>',
                    remove: 'pnpm remove <package>',
                    run: 'pnpm run <script>'
                }
            }
        };
    }
}

// Task Runner Information
class TaskRunnerInfo {
    static getTaskTypes() {
        return {
            development: {
                scripts: ['dev', 'start', 'serve'],
                purpose: 'Start development servers and watch for changes'
            },
            build: {
                scripts: ['build', 'compile', 'bundle'],
                purpose: 'Compile and bundle code for production'
            },
            testing: {
                scripts: ['test', 'test:watch', 'test:coverage'],
                purpose: 'Run automated tests and generate reports'
            },
            linting: {
                scripts: ['lint', 'lint:fix', 'format'],
                purpose: 'Check and fix code quality and style'
            },
            deployment: {
                scripts: ['deploy', 'publish', 'release'],
                purpose: 'Deploy application to production environments'
            },
            maintenance: {
                scripts: ['clean', 'update', 'audit'],
                purpose: 'Clean up files and maintain project health'
            }
        };
    }
}

// Initialize the demo when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PackageManagerDemo();
});

// Export for potential testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PackageManagerDemo, PackageManagerComparison, TaskRunnerInfo };
}
