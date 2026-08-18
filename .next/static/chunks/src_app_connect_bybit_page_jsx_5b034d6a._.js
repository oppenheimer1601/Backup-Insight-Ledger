(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push(["static/chunks/src_app_connect_bybit_page_jsx_5b034d6a._.js", {

"[project]/src/app/connect/bybit/page.jsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>BybitConnect)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
        style: {
            padding: "20px",
            textAlign: "center"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Bybit Wallet Connection"
            }, void 0, false, {
                fileName: "[project]/src/app/connect/bybit/page.jsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: "Account:"
                    }, void 0, false, {
                        fileName: "[project]/src/app/connect/bybit/page.jsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    " ",
                    account ? account : "Not Connected"
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/connect/bybit/page.jsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: connectBybit,
                disabled: isButtonDisabled,
                children: walletAvailable ? buttonText : "Install Bybit Wallet"
            }, void 0, false, {
                fileName: "[project]/src/app/connect/bybit/page.jsx",
                lineNumber: 48,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/connect/bybit/page.jsx",
        lineNumber: 43,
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

//# sourceMappingURL=src_app_connect_bybit_page_jsx_5b034d6a._.js.map