const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client')));

// Package Manager API endpoints
app.get('/api/package-managers', (req, res) => {
    res.json({
        npm: {
            name: 'npm',
            description: 'Node Package Manager - The default package manager for Node.js',
            install_command: 'npm install',
            pros: [
                'Comes bundled with Node.js',
                'Largest package registry',
                'Most widely used and supported',
                'Good documentation'
            ],
            cons: [
                'Can be slower than alternatives',
                'Flat node_modules structure issues',
                'Historical security vulnerabilities'
            ],
            best_for: 'General purpose, beginners, compatibility'
        },
        yarn: {
            name: 'Yarn',
            description: 'Fast, reliable, and secure dependency management',
            install_command: 'yarn install',
            pros: [
                'Faster package installation',
                'Better caching mechanism',
                'Workspaces for monorepos',
                'Deterministic installs'
            ],
            cons: [
                'Additional tool to install',
                'Facebook/Meta maintained',
                'Some compatibility issues'
            ],
            best_for: 'Teams, monorepos, performance-critical projects'
        },
        pnpm: {
            name: 'pnpm',
            description: 'Fast, disk space efficient package manager',
            install_command: 'pnpm install',
            pros: [
                'Saves significant disk space',
                'Faster than npm and yarn',
                'Strict dependency resolution',
                'Great for CI/CD'
            ],
            cons: [
                'Newer tool with smaller community',
                'Some packages may have compatibility issues',
                'Learning curve for symlink structure'
            ],
            best_for: 'Large projects, disk space constraints, strict dependency management'
        }
    });
});

// Task Runner information API
app.get('/api/task-runners', (req, res) => {
    res.json({
        npm_scripts: {
            description: 'Built-in task runner using package.json scripts',
            examples: {
                development: {
                    'start': 'node server.js',
                    'dev': 'nodemon server.js',
                    'dev:frontend': 'webpack serve --mode development'
                },
                build: {
                    'build': 'webpack --mode production',
                    'build:css': 'sass src/styles/main.scss dist/style.css',
                    'build:js': 'webpack --mode production'
                },
                testing: {
                    'test': 'jest',
                    'test:watch': 'jest --watch',
                    'test:coverage': 'jest --coverage'
                },
                quality: {
                    'lint': 'eslint src/',
                    'lint:fix': 'eslint src/ --fix',
                    'format': 'prettier --write src/'
                },
                deployment: {
                    'deploy': 'npm run build && npm run start',
                    'predeploy': 'npm run test && npm run lint',
                    'postdeploy': 'npm run cleanup'
                }
            }
        },
        alternatives: {
            gulp: 'Streaming build system with code-over-configuration',
            grunt: 'JavaScript task runner with file-based configuration',
            webpack: 'Module bundler with powerful plugin system',
            rollup: 'Module bundler optimized for libraries',
            vite: 'Fast build tool for modern web development'
        }
    });
});

// Demo endpoints for script simulation
app.post('/api/simulate/:script', (req, res) => {
    const { script } = req.params;
    
    const simulations = {
        build: {
            steps: [
                'Cleaning previous build...',
                'Compiling SCSS to CSS...',
                'Bundling JavaScript with Webpack...',
                'Optimizing assets...',
                'Build completed successfully!'
            ],
            duration: 3000
        },
        test: {
            steps: [
                'Running test suite...',
                'Testing package manager functionality...',
                'Testing task runner scripts...',
                'All tests passed!'
            ],
            duration: 2500
        },
        lint: {
            steps: [
                'Linting JavaScript files...',
                'Checking CSS/SCSS files...',
                'Code quality check completed!'
            ],
            duration: 1500
        },
        dev: {
            steps: [
                'Starting development server...',
                'Webpack dev server running on port 8080...',
                'Backend server running on port 3000...',
                'Development environment ready!'
            ],
            duration: 2000
        }
    };

    const simulation = simulations[script];
    if (simulation) {
        res.json({
            success: true,
            script,
            steps: simulation.steps,
            estimated_duration: simulation.duration
        });
    } else {
        res.status(404).json({
            success: false,
            error: `Script "${script}" not found`
        });
    }
});

// Project statistics endpoint
app.get('/api/stats', (req, res) => {
    res.json({
        package_managers: 3,
        npm_scripts: 12,
        dependencies: 15,
        automation_coverage: '100%',
        build_time: '~3s',
        test_coverage: '85%'
    });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        node_version: process.version,
        environment: process.env.NODE_ENV || 'development'
    });
});

// Serve the main HTML file for the root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: err.message
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Not found',
        message: `Route ${req.originalUrl} not found`
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
🚀 Package Manager & Task Runner POC Server
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 Server: http://localhost:${PORT}
📍 API: http://localhost:${PORT}/api
📍 Health: http://localhost:${PORT}/api/health
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Available npm scripts:
• npm run dev - Start development with auto-reload
• npm run build - Build for production
• npm run test - Run test suite
• npm run lint - Check code quality
• npm run dev:full - Start both frontend and backend

Try different package managers:
• npm install && npm start
• yarn install && yarn start  
• pnpm install && pnpm start
    `);
});
