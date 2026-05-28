
const configUtils = require("C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-native/metro-config/dist");
const { resolve: metroResolve } = require("C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/metro-resolver");
const fs = require("fs");
const path = require("path");

const projectRoot = fs.realpathSync.native(__dirname);
const modelerNodeRoot = fs.realpathSync.native("C:/Program Files/Mendix/11.10.0/modeler/tools/node");
const modelerNodeModules = "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules";
const mendixRuntimeRoot = path.join(modelerNodeModules, "mendix");
const mxApiRoot = path.join(mendixRuntimeRoot, "mx-api");

function resolveMendixModule(moduleName) {
    if (moduleName === "mendix") {
        return mendixRuntimeRoot;
    }

    if (moduleName.startsWith("mendix/")) {
        return path.join(mendixRuntimeRoot, moduleName.slice("mendix/".length));
    }

    if (moduleName === "mx-api") {
        return mxApiRoot;
    }

    if (moduleName.startsWith("mx-api/")) {
        return path.join(mxApiRoot, moduleName.slice("mx-api/".length));
    }

    return null;
}

function asExistingFile(filePath) {
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        return fs.realpathSync.native(filePath);
    }

    return null;
}

function resolveMendixFile(moduleName, platform) {
    const modulePath = resolveMendixModule(moduleName);

    if (!modulePath) {
        return null;
    }

    const candidateFiles = [];

    if (platform) {
        candidateFiles.push(modulePath + "." + platform + ".js");
        candidateFiles.push(path.join(modulePath, "index." + platform + ".js"));
    }

    candidateFiles.push(
        modulePath + ".native.js",
        modulePath + ".js",
        path.join(modulePath, "index.native.js"),
        path.join(modulePath, "index.js")
    );

    for (const candidateFile of candidateFiles) {
        const resolvedFile = asExistingFile(candidateFile);

        if (resolvedFile) {
            return resolvedFile;
        }
    }

    return null;
}

const metroConfig = {
    projectRoot,
    watchFolders: [
        fs.realpathSync.native("C:/dev/MxCLI/Handson/Helpdesk/theme"),
        fs.realpathSync.native("C:/dev/MxCLI/Handson/Helpdesk/javascriptsource"),
        fs.realpathSync.native("C:/dev/MxCLI/Handson/Helpdesk/themesource"),
        fs.realpathSync.native("C:/dev/MxCLI/Handson/Helpdesk/.mendix-cache/modules"),
        modelerNodeRoot,
    ],
    resolver: {
        useWatchman: true,
        platforms: ["ios", "android"],
        sourceExts: ["native.js", "js", "jsx", "ts", "tsx", "cjs", "mjs", "json", "js_commonjs-exports", "js_commonjs-module"],
        resolveRequest(context, moduleName, platform) {
            const redirectedFile = resolveMendixFile(moduleName, platform);

            if (redirectedFile) {
                return {
                    type: "sourceFile",
                    filePath: redirectedFile,
                };
            }

            const redirectedModule = resolveMendixModule(moduleName);

            return metroResolve(context, redirectedModule ?? moduleName, platform);
        },
        extraNodeModules: {
            "@babel/runtime": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@babel/runtime",
            "big.js": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/big.js",
            "react": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/react",
            "react-dom": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/react-dom",
            "react-native-gesture-handler": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/react-native-gesture-handler",
            "react-native": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/react-native",
            "hermes-compiler": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/hermes-compiler",
            "@react-native-community/cli": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-native-community/cli",
            "@react-native-community/cli-platform-android": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-native-community/cli-platform-android",
            "@react-native-community/cli-platform-ios": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-native-community/cli-platform-ios",
            "react-native-device-info": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/react-native-device-info",
            "react-native-material-menu": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/react-native-material-menu",
            "@react-navigation/bottom-tabs": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-navigation/bottom-tabs",
            "@react-navigation/core": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-navigation/core",
            "@react-navigation/drawer": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-navigation/drawer",
            "@react-navigation/native": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-navigation/native",
            "@react-navigation/stack": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-navigation/stack",
            "@react-navigation/native-stack": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-navigation/native-stack",
            "react-native-svg": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/react-native-svg",
            "react-native-tab-view": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/react-native-tab-view",
            "@react-native-vector-icons/common": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-native-vector-icons/common",
            "@d11/react-native-fast-image": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@d11/react-native-fast-image",
            "@shopify/flash-list": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@shopify/flash-list",
            "react-native-screens": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/react-native-screens",
            "react-native-localize": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/react-native-localize",
            "react-native-reanimated": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/react-native-reanimated",
            "react-native-worklets": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/react-native-worklets",
            "react-native-safe-area-context": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/react-native-safe-area-context",
            "react-native-blob-util": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/react-native-blob-util",
            "@react-native-async-storage/async-storage": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-native-async-storage/async-storage",
            "@react-native-community/datetimepicker": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-native-community/datetimepicker",
            "eventemitter3": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/eventemitter3",
            "@react-native-picker/picker": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-native-picker/picker",
            "deprecated-react-native-prop-types": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/deprecated-react-native-prop-types",
            "@react-native/metro-config": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@react-native/metro-config",
            "@rollup/plugin-alias": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/@rollup/plugin-alias",
            "mendix": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/mendix",
            "mx-global": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/mx-global",
            "mx-api": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/mendix/mx-api",
            "mx-api/data": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/mendix/mx-api/data",
            "mx-api/parser": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/mendix/mx-api/parser",
            "mx-api/session": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/mendix/mx-api/session",
            "mx-api/ui": "C:/Program Files/Mendix/11.10.0/modeler/tools/node/node_modules/mendix/mx-api/ui"
        }
    },
    cacheVersion: "sha.14879b8d",
};

module.exports = configUtils.mergeConfig(configUtils.getDefaultConfig(__dirname), metroConfig);
