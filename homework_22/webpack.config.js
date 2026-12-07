// homework_22/webpack.config.js

const path = require("path");

const MiniCssExtractPlugin = require("mini-css-extract-plugin");

const HtmlWebpackPlugin = require("html-webpack-plugin");

const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");

module.exports = {
  mode: process.env.NODE_ENV || "production",
  entry: "./src/index.js",

  output: {
    filename: "bundle.js",

    path: path.resolve(__dirname, "dist"),

    clean: true,
  },

  module: {
    rules: [
      {
        test: /\.js$/,

        exclude: /node_modules/,

        use: {
          loader: "babel-loader",

          options: {
            presets: ["@babel/preset-env"],
          },
        },
      },

      {
        test: /\.scss$/,

        use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"],
      },
    ],
  },

  plugins: [
    new MiniCssExtractPlugin({
      filename: "styles.css",
    }),

    new HtmlWebpackPlugin({
      template: "./src/index.html",
    }),
  ],

  optimization: {
    minimize: true,

    minimizer: ["...", new CssMinimizerPlugin()],
  },

  devServer: {
    static: "./dist",

    open: true,

    port: 3000,
  },
};
