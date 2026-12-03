const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const pages = [
  { name: 'index', title: 'RxJS homework' },
  { name: 'polling', title: 'Polling' },
  { name: 'posts', title: 'Posts with comments' },
  { name: 'dashboard', title: 'Project Management Dashboard' },
];

module.exports = {
  entry: Object.fromEntries(pages.map(({ name }) => [name, `./src/${name === 'index' ? 'index' : `${name}/index`}.js`])),
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash].js',
    assetModuleFilename: 'assets/[name].[contenthash][ext]',
    clean: true,
  },
  module: {
    rules: [
      { test: /\.js$/, exclude: /node_modules/, use: 'babel-loader' },
      { test: /\.css$/, use: [MiniCssExtractPlugin.loader, 'css-loader'] },
      { test: /\.(png|jpe?g|gif|svg|ico)$/i, type: 'asset/resource' },
    ],
  },
  plugins: [
    new webpack.DefinePlugin({
      API_URL: JSON.stringify(process.env.API_URL || 'http://localhost:7070'),
    }),
    new MiniCssExtractPlugin({ filename: '[name].[contenthash].css' }),
    ...pages.map(({ name, title }) => new HtmlWebpackPlugin({
      template: './src/template.html',
      filename: `${name}.html`,
      chunks: [name],
      title,
    })),
  ],
  devServer: { port: 8080, open: false },
};
