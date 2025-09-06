// Package Manager Comparison Module
// This module provides detailed information about different package managers

class PackageManagerInfo {
    static getDetailedComparison() {
        return {
            npm: {
                name: 'npm (Node Package Manager)',
                version: 'v9+',
                maintainer: 'npm Inc. (GitHub)',
                release_year: 2010,
                
                characteristics: {
                    installation: 'Comes bundled with Node.js',
                    node_modules: 'Flat structure (npm 3+)',
                    lockfile: 'package-lock.json',
                    registry: 'npmjs.com (largest)',
                    caching: 'Basic caching mechanism'
                },
                
                performance: {
                    install_speed: 'Moderate',
                    disk_usage: 'High (duplicated packages)',
                    memory_usage: 'Moderate',
                    ci_optimization: 'npm ci for faster CI builds'
                },
                
                commands: {
                    install_all: 'npm install',
                    install_package: 'npm install <package>',
                    install_dev: 'npm install --save-dev <package>',
                    uninstall: 'npm uninstall <package>',
                    update: 'npm update',
                    run_script: 'npm run <script>',
                    audit: 'npm audit',
                    list: 'npm list'
                },
                
                advanced_features: [
                    'npm workspaces (monorepo support)',
                    'npm audit (security scanning)',
                    'npm ci (clean install for CI)',
                    'npm pack (create package tarball)',
                    'npm publish (publish to registry)'
                ]
            },
            
            yarn: {
                name: 'Yarn (Yet Another Resource Negotiator)',
                version: 'v3+ (Berry)',
                maintainer: 'Meta (Facebook)',
                release_year: 2016,
                
                characteristics: {
                    installation: 'Separate installation required',
                    node_modules: 'Plug\'n\'Play (PnP) or node_modules',
                    lockfile: 'yarn.lock',
                    registry: 'npmjs.com (same as npm)',
                    caching: 'Advanced caching and offline support'
                },
                
                performance: {
                    install_speed: 'Fast (parallel downloads)',
                    disk_usage: 'Moderate (better caching)',
                    memory_usage: 'Low (with PnP)',
                    ci_optimization: 'yarn install --frozen-lockfile'
                },
                
                commands: {
                    install_all: 'yarn install',
                    install_package: 'yarn add <package>',
                    install_dev: 'yarn add --dev <package>',
                    uninstall: 'yarn remove <package>',
                    update: 'yarn upgrade',
                    run_script: 'yarn <script> (no "run" needed)',
                    audit: 'yarn audit',
                    list: 'yarn list'
                },
                
                advanced_features: [
                    'Yarn Workspaces (excellent monorepo)',
                    'Plug\'n\'Play (PnP) mode',
                    'Zero-installs capability',
                    'Built-in TypeScript support',
                    'Yarn Berry (modern architecture)'
                ]
            },
            
            pnpm: {
                name: 'pnpm (Performant npm)',
                version: 'v8+',
                maintainer: 'pnpm contributors',
                release_year: 2017,
                
                characteristics: {
                    installation: 'Separate installation required',
                    node_modules: 'Symlinked structure',
                    lockfile: 'pnpm-lock.yaml',
                    registry: 'npmjs.com (same as npm)',
                    caching: 'Content-addressable storage'
                },
                
                performance: {
                    install_speed: 'Fastest',
                    disk_usage: 'Lowest (shared dependencies)',
                    memory_usage: 'Low',
                    ci_optimization: 'pnpm install --frozen-lockfile'
                },
                
                commands: {
                    install_all: 'pnpm install',
                    install_package: 'pnpm add <package>',
                    install_dev: 'pnpm add --save-dev <package>',
                    uninstall: 'pnpm remove <package>',
                    update: 'pnpm update',
                    run_script: 'pnpm run <script>',
                    audit: 'pnpm audit',
                    list: 'pnpm list'
                },
                
                advanced_features: [
                    'Workspace support (monorepos)',
                    'Strict dependency isolation',
                    'Content-addressable storage',
                    'Side-effect-free installs',
                    'Excellent CI/CD performance'
                ]
            }
        };
    }
    
    static getUseCaseRecommendations() {
        return {
            beginners: {
                recommended: 'npm',
                reason: 'Comes with Node.js, extensive documentation, largest community'
            },
            teams: {
                recommended: 'yarn',
                reason: 'Better collaboration features, workspaces, deterministic installs'
            },
            performance: {
                recommended: 'pnpm',
                reason: 'Fastest installs, lowest disk usage, strict dependency management'
            },
            monorepos: {
                recommended: 'yarn or pnpm',
                reason: 'Excellent workspace support and dependency management'
            },
            ci_cd: {
                recommended: 'pnpm',
                reason: 'Fastest installs, better caching, reproducible builds'
            },
            enterprise: {
                recommended: 'npm or yarn',
                reason: 'Mature ecosystem, enterprise support, proven track record'
            }
        };
    }
}

module.exports = PackageManagerInfo;
