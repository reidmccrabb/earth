import copy from "copy-webpack-plugin";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.plugins.push(
        new copy({
          patterns: [
            {
              from: join(__dirname, "node_modules/cesium/Build/Cesium/Workers"),
              to: "../public/static/cesium/Workers",
            },
            {
              from: join(
                __dirname,
                "node_modules/cesium/Build/Cesium/ThirdParty"
              ),
              to: "../public/static/cesium/ThirdParty",
            },
            {
              from: join(__dirname, "node_modules/cesium/Build/Cesium/Assets"),
              to: "../public/static/cesium/Assets",
            },
            {
              from: join(__dirname, "node_modules/cesium/Build/Cesium/Widgets"),
              to: "../public/static/cesium/Widgets",
            },
          ],
        })
      );
    }

    config.resolve.alias = {
      ...config.resolve.alias,
      rbush: join(__dirname, "node_modules/rbush/rbush.js"),
    };

    config.resolve.exportsFields = [];
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
    };
    // config.externals = config.externals || [];
    // config.externals.push("cesium");

    config.module.rules.push({
      test: /\.js$/,
      enforce: "pre",
      use: ["source-map-loader"],
    });

    return config;
  },
};

export default nextConfig;
