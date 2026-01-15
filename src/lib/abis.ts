export const TIP20_ABI = [
    {
        "inputs": [
            { "name": "to", "type": "address" },
            { "name": "amount", "type": "uint256" },
            { "name": "memo", "type": "bytes32" }
        ],
        "name": "transferWithMemo",
        "outputs": [
            { "name": "", "type": "bool" }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    }
] as const;
