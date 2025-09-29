// webpack.config.js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/index.js', // 入口文件
  output: {
    path: path.resolve(__dirname, 'dist'), // 输出目录
    filename: 'bundle.js', // 输出文件名
    clean: true, // 在每次构建前清理输出目录
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/, // 匹配 .js 和 .jsx 文件
        exclude: /node_modules/, // 排除 node_modules 目录
        use: {
          loader: 'babel-loader', // 使用 babel-loader 转译
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react'], // 使用 Babel 预设
          },
        },
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'], // 自动解析这些扩展名
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html', // 使用 public/index.html 作为模板
    }),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'), // 静态文件目录
    },
    compress: true, // 启用 gzip 压缩
    port: 3000, // 开发服务器端口
    hot: true, // 启用热模块替换

    proxy: [
      {
        // 匹配组件中以'/api'开头的请求
        // http://dyapi.woa.com/anDengAPI
        '/': {
          target: 'http://dyapi.woa.com', // 后端服务器地址
          // changeOrigin: true, // 修改请求头中的Origin为目标服务器地址
          // pathRewrite: { '^/api': '/anDengAPI' } // 去掉请求路径中的'/api'前缀
        }
      }
    ],
  },
  mode: 'development', // 开发模式，生产模式请使用 'production'
};
