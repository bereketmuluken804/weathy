import path from "node:path";
import HtmlWebpackPlugin from "html-webpack-plugin";

export default {
  mode:"development", 
  entry :"./src/index.js",// starting(entry) point
  output: {
    filename:"main.js",// bundle name
    path:path.resolve(import.meta.dirname,"dist"),// output folder
    clean:true,// clear old builds
  },
  plugins: [
    new HtmlWebpackPlugin({
        template: "./src/index.html",
    })
  ],
  module: {
    rules: [
        {
            test: /\.css$/i,
            use: ["style-loader", "css-loader"]
        },
        {
            test: /\.html$/i,
            use: ["html-loader"],

        },
        {
            test:/\.(png|svg|jpg|jpeg|gif)$/i,
            type:"asset/resource",
        },
    ]
  },
  devtool:"eval-source-map",// better debugging
  devServer: {
    watchFiles: ["./src/index.html"],// watch HTML changes
  },
};