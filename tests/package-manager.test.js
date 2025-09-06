// Test file demonstrating package manager concepts
const PackageManagerInfo = require('../server/package-info');

describe('Package Manager Information', () => {
    test('should return information for all three package managers', () => {
        const comparison = PackageManagerInfo.getDetailedComparison();
        
        expect(comparison).toHaveProperty('npm');
        expect(comparison).toHaveProperty('yarn');
        expect(comparison).toHaveProperty('pnpm');
    });

    test('should have consistent structure for each package manager', () => {
        const comparison = PackageManagerInfo.getDetailedComparison();
        
        Object.values(comparison).forEach(pm => {
            expect(pm).toHaveProperty('name');
            expect(pm).toHaveProperty('characteristics');
            expect(pm).toHaveProperty('performance');
            expect(pm).toHaveProperty('commands');
            expect(pm).toHaveProperty('advanced_features');
        });
    });

    test('should provide use case recommendations', () => {
        const recommendations = PackageManagerInfo.getUseCaseRecommendations();
        
        expect(recommendations).toHaveProperty('beginners');
        expect(recommendations).toHaveProperty('teams');
        expect(recommendations).toHaveProperty('performance');
        expect(recommendations.beginners.recommended).toBe('npm');
        expect(recommendations.performance.recommended).toBe('pnpm');
    });
});

describe('npm Scripts as Task Runners', () => {
    test('should validate common script patterns', () => {
        const commonScripts = [
            'start', 'dev', 'build', 'test', 
            'lint', 'clean', 'deploy'
        ];
        
        commonScripts.forEach(script => {
            expect(typeof script).toBe('string');
            expect(script.length).toBeGreaterThan(0);
        });
    });

    test('should demonstrate script composition', () => {
        // Example of how scripts can be composed
        const scriptExamples = {
            'build': 'npm run build:css && npm run build:js',
            'dev:full': 'concurrently "npm run dev:backend" "npm run dev:frontend"',
            'pre-commit': 'npm run lint && npm run test'
        };
        
        Object.entries(scriptExamples).forEach(([name, command]) => {
            expect(name).toBeTruthy();
            expect(command).toContain('npm run');
        });
    });
});
