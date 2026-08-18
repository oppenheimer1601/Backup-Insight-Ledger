module.exports = {

"[externals]/node:crypto [external] (node:crypto, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}}),
"[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript)\" } [app-rsc] (structured image object, ecmascript, Next.js server component)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript)\" } [app-rsc] (structured image object, ecmascript)"));
}}),
"[project]/src/app/layout.jsx [app-rsc] (ecmascript, Next.js server component)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.jsx [app-rsc] (ecmascript)"));
}}),
"[project]/src/app/portfolio/[address]/page.jsx [app-rsc] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>PortfolioPage)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
;
;
// ---------- Existing Blockchain Data Fetching ----------
async function getWalletData(address) {
    const host = ("TURBOPACK compile-time value", "http://localhost:3000") || "";
    async function fetchData(url) {
        const res = await fetch(url, {
            cache: "no-cache"
        });
        if (!res.ok) {
            const errorText = await res.text();
            throw new Error(`API Error: ${res.status}. Response: ${errorText}`);
        }
        try {
            return await res.json();
        } catch (error) {
            throw new Error(`Failed to parse JSON. Error: ${error.message}`);
        }
    }
    const txUrl = `${host}/api/getTransactions?address=${address}`;
    const balanceUrl = `${host}/api/getBalance?address=${address}`;
    const tokenUrl = `${host}/api/getTokenTx?address=${address}`;
    const [txData, balanceData, tokenData] = await Promise.all([
        fetchData(txUrl),
        fetchData(balanceUrl),
        fetchData(tokenUrl)
    ]);
    return {
        txData,
        balanceData,
        tokenData
    };
}
function fromWei(weiValue) {
    return Number(weiValue) / 1e18;
}
// ---------- New Functions for ML Metrics ----------
// These functions assume your separate ML endpoints return a JSON object containing { result: <numeric_value> }.
async function getTransactionCount(address) {
    const host = ("TURBOPACK compile-time value", "http://localhost:3000") || "";
    const res = await fetch(`${host}/api/getTxCount?address=${address}`, {
        cache: "no-cache"
    });
    if (!res.ok) {
        const errorMsg = await res.text();
        throw new Error(`Error fetching transaction count: ${errorMsg}`);
    }
    return await res.json();
}
async function getWalletAgeData(address) {
    const host = ("TURBOPACK compile-time value", "http://localhost:3000") || "";
    const res = await fetch(`${host}/api/getWalletAge?address=${address}`, {
        cache: "no-cache"
    });
    if (!res.ok) {
        const errorMsg = await res.text();
        throw new Error(`Error fetching wallet age: ${errorMsg}`);
    }
    return await res.json();
}
async function getAvgTxValue(address) {
    const host = ("TURBOPACK compile-time value", "http://localhost:3000") || "";
    const res = await fetch(`${host}/api/getAvgTxValue?address=${address}`, {
        cache: "no-cache"
    });
    if (!res.ok) {
        const errorMsg = await res.text();
        throw new Error(`Error fetching average transaction value: ${errorMsg}`);
    }
    return await res.json();
}
/**
 * Combines the ML metrics from individual endpoints and computes transaction_frequency.
 */ async function getMLMetrics(address) {
    const [txCountData, walletAgeData, avgTxData] = await Promise.all([
        getTransactionCount(address),
        getWalletAgeData(address),
        getAvgTxValue(address)
    ]);
    // Assume endpoints return numeric value in property 'result'
    const transaction_count = Number(txCountData.result);
    const wallet_age = Number(walletAgeData.result);
    const avg_transaction_value = Number(avgTxData.result); // already in ETH or converted accordingly
    const transaction_frequency = wallet_age > 0 ? transaction_count / wallet_age : transaction_count;
    return {
        transaction_count,
        avg_transaction_value,
        wallet_age,
        transaction_frequency
    };
}
/**
 * Calls the prediction API endpoint with the computed ML features.
 */ async function getRiskPrediction(mlFeatures) {
    const host = ("TURBOPACK compile-time value", "http://localhost:3000") || "";
    const { transaction_count, avg_transaction_value, wallet_age, transaction_frequency } = mlFeatures;
    const predictionUrl = `${host}/api/predictRisk?transaction_count=${transaction_count}` + `&avg_transaction_value=${avg_transaction_value}` + `&transaction_frequency=${transaction_frequency}` + `&wallet_age=${wallet_age}`;
    const res = await fetch(predictionUrl, {
        cache: "no-cache"
    });
    if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Error fetching risk prediction: ${errorText}`);
    }
    return await res.json();
}
async function PortfolioPage({ params }) {
    const { address } = await params;
    let blockchainData;
    try {
        blockchainData = await getWalletData(address);
    } catch (error) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                padding: "2rem",
                fontFamily: "Arial, sans-serif",
                color: "red"
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: [
                        "Error Fetching Data for Wallet: ",
                        address
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                    lineNumber: 128,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: error.message
                }, void 0, false, {
                    fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                    lineNumber: 129,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/portfolio/[address]/page.jsx",
            lineNumber: 127,
            columnNumber: 7
        }, this);
    }
    const { txData, balanceData, tokenData } = blockchainData;
    const balanceInEth = fromWei(balanceData && balanceData.result);
    // Get ML metrics from separate endpoints.
    let mlFeatures = {};
    try {
        mlFeatures = await getMLMetrics(address);
    } catch (error) {
        mlFeatures = {
            transaction_count: 0,
            avg_transaction_value: 0,
            wallet_age: 0,
            transaction_frequency: 0
        };
    }
    // Get ML risk prediction from the predictRisk endpoint.
    let riskPrediction = {
        prediction: "Unavailable"
    };
    try {
        riskPrediction = await getRiskPrediction(mlFeatures);
    } catch (error) {
        riskPrediction = {
            prediction: error.message
        };
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            padding: "2rem",
            fontFamily: "Arial, sans-serif"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                children: [
                    "Portfolio for Wallet: ",
                    address
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                style: {
                    marginTop: "2rem"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Wallet Balance"
                    }, void 0, false, {
                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                        lineNumber: 163,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Balance: ",
                            balanceInEth,
                            " ETH"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                        lineNumber: 164,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                lineNumber: 162,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                style: {
                    marginTop: "2rem"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Transaction History"
                    }, void 0, false, {
                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                        lineNumber: 168,
                        columnNumber: 9
                    }, this),
                    txData.result && txData.result.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        style: {
                            maxHeight: "300px",
                            overflowY: "scroll"
                        },
                        children: txData.result.map((tx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                style: {
                                    marginBottom: "0.5rem"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Hash:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                        lineNumber: 173,
                                        columnNumber: 17
                                    }, this),
                                    " ",
                                    tx.hash,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                        lineNumber: 173,
                                        columnNumber: 50
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "From:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                        lineNumber: 174,
                                        columnNumber: 17
                                    }, this),
                                    " ",
                                    tx.from,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                        lineNumber: 174,
                                        columnNumber: 50
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "To:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                        lineNumber: 175,
                                        columnNumber: 17
                                    }, this),
                                    " ",
                                    tx.to,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                        lineNumber: 175,
                                        columnNumber: 46
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Value:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                        lineNumber: 176,
                                        columnNumber: 17
                                    }, this),
                                    " ",
                                    tx.value
                                ]
                            }, tx.hash, true, {
                                fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                lineNumber: 172,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                        lineNumber: 170,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "No transactions found."
                    }, void 0, false, {
                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                        lineNumber: 181,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                lineNumber: 167,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                style: {
                    marginTop: "2rem"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "ERC-20 Token Transfers"
                    }, void 0, false, {
                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this),
                    tokenData.result && tokenData.result.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        style: {
                            maxHeight: "300px",
                            overflowY: "scroll"
                        },
                        children: tokenData.result.map((tokenTx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                style: {
                                    marginBottom: "0.5rem"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Token:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                        lineNumber: 191,
                                        columnNumber: 17
                                    }, this),
                                    " ",
                                    tokenTx.tokenName,
                                    " (",
                                    tokenTx.tokenSymbol,
                                    ") ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                        lineNumber: 191,
                                        columnNumber: 85
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "From:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                        lineNumber: 192,
                                        columnNumber: 17
                                    }, this),
                                    " ",
                                    tokenTx.from,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                        lineNumber: 192,
                                        columnNumber: 55
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "To:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                        lineNumber: 193,
                                        columnNumber: 17
                                    }, this),
                                    " ",
                                    tokenTx.to,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                        lineNumber: 193,
                                        columnNumber: 51
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Value:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                        lineNumber: 194,
                                        columnNumber: 17
                                    }, this),
                                    " ",
                                    tokenTx.value
                                ]
                            }, tokenTx.hash, true, {
                                fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                lineNumber: 190,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                        lineNumber: 188,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "No token transfers found."
                    }, void 0, false, {
                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                        lineNumber: 199,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                lineNumber: 185,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                style: {
                    marginTop: "2rem",
                    padding: "1rem",
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    textAlign: "center"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "ML Risk Prediction"
                    }, void 0, false, {
                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                        lineNumber: 204,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "Risk Prediction:"
                            }, void 0, false, {
                                fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                lineNumber: 206,
                                columnNumber: 11
                            }, this),
                            " ",
                            riskPrediction.prediction
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                        lineNumber: 205,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "ML Model Features Computed:"
                            }, void 0, false, {
                                fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                lineNumber: 209,
                                columnNumber: 11
                            }, this),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                lineNumber: 209,
                                columnNumber: 56
                            }, this),
                            "Transaction Count: ",
                            mlFeatures.transaction_count,
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                lineNumber: 210,
                                columnNumber: 61
                            }, this),
                            "Avg Transaction Value: ",
                            mlFeatures.avg_transaction_value.toFixed(6),
                            " ETH ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                lineNumber: 211,
                                columnNumber: 84
                            }, this),
                            "Transaction Frequency: ",
                            mlFeatures.transaction_frequency.toFixed(2),
                            " per day ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                                lineNumber: 212,
                                columnNumber: 88
                            }, this),
                            "Wallet Age: ",
                            mlFeatures.wallet_age,
                            " days"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                        lineNumber: 208,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/portfolio/[address]/page.jsx",
                lineNumber: 203,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/portfolio/[address]/page.jsx",
        lineNumber: 159,
        columnNumber: 5
    }, this);
}
}}),
"[project]/src/app/portfolio/[address]/page.jsx [app-rsc] (ecmascript, Next.js server component)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/portfolio/[address]/page.jsx [app-rsc] (ecmascript)"));
}}),

};

//# sourceMappingURL=%5Broot%20of%20the%20server%5D__2a04c827._.js.map