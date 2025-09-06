const path = require('path');

module.exports = {
    entry: './client/js/main.js',
    output: {
        path: path.resolve(__dirname, 'client/dist'),
        filename: 'bundle.js',
        clean: true
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env']
                    }
                }
            }
        ]
    },
    devServer: {
        static: {
            directory: path.join(__dirname, 'client')
        },
        port: 8080,
        open: true,
        hot: true
    },
    mode: 'development',
    resolve: {
        extensions: ['.js', '.json']
    }
};
