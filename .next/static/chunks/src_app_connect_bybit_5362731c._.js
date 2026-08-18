(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push(["static/chunks/src_app_connect_bybit_5362731c._.js", {

"[project]/src/app/connect/bybit/styles.module.css [app-client] (css module)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v({
  "account": "styles-module__vw1suW__account",
  "button": "styles-module__vw1suW__button",
  "container": "styles-module__vw1suW__container",
  "heading": "styles-module__vw1suW__heading",
});
}}),
"[project]/src/app/connect/bybit/page.jsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>BybitConnect)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$connect$2f$bybit$2f$styles$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/app/connect/bybit/styles.module.css [app-client] (css module)"); // Import CSS module
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function BybitConnect() {
    _s();
    const [walletAvailable, setWalletAvailable] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [account, setAccount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [buttonText, setButtonText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("Connect Bybit Wallet");
    const [isButtonDisabled, setButtonDisabled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Check if the Bybit wallet extension is installed
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BybitConnect.useEffect": ()=>{
            if ("object" !== "undefined" && window.ethereum && window.ethereum.isBybit) {
                console.log("Bybit Wallet detected");
                setWalletAvailable(true);
            } else {
                console.log("Install Bybit Wallet extension");
                setWalletAvailable(false);
            }
        }
    }["BybitConnect.useEffect"], []);
    // Function to connect to Bybit wallet
    const connectBybit = async ()=>{
        if (window.ethereum && window.ethereum.isBybit) {
            try {
                setButtonDisabled(true);
                const accounts = await window.ethereum.request({
                    method: "eth_requestAccounts"
                });
                if (accounts && accounts.length > 0) {
                    setAccount(accounts[0]);
                    setButtonText("Connected");
                    console.log("Connected Address:", accounts[0]);
                }
            } catch (error) {
                console.error("Connection Error:", error);
            }
            setButtonDisabled(false);
        } else {
            alert("Bybit Wallet extension not found!");
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$connect$2f$bybit$2f$styles$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].container,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$connect$2f$bybit$2f$styles$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].heading,
                children: "Bybit Wallet Connection"
            }, void 0, false, {
                fileName: "[project]/src/app/connect/bybit/page.jsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$connect$2f$bybit$2f$styles$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].account,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: "Account:"
                    }, void 0, false, {
                        fileName: "[project]/src/app/connect/bybit/page.jsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    " ",
                    account ? account : "Not Connected"
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/connect/bybit/page.jsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$connect$2f$bybit$2f$styles$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].button,
                onClick: connectBybit,
                disabled: isButtonDisabled,
                children: walletAvailable ? buttonText : "Install Bybit Wallet"
            }, void 0, false, {
                fileName: "[project]/src/app/connect/bybit/page.jsx",
                lineNumber: 49,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/connect/bybit/page.jsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
_s(BybitConnect, "hhtZMacy+PZrHlHkWG2dqfeg4Zo=");
_c = BybitConnect;
var _c;
__turbopack_context__.k.register(_c, "BybitConnect");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=src_app_connect_bybit_5362731c._.js.map