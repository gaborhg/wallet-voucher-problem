/**
 * The simplest fully working solution.
 *
 * Problem: Given lists of item prices and wallet amounts, plus a limited number of vouchers
 * that reduce an item's price by 'voucherValue', find the maximum number of items that can be purchased.
 * Each item must be bought with exactly one wallet, optionally using one voucher per wallet.
 *
 * Architecture: Binary Search for Answer + Greedy Check.
 * - Binary search on the number of items k (0 to min(n, m)).
 * - For each k, check feasibility with a greedy wallet assignment.
 *
 * Overall Complexity: O(N^2 log N)
 * - Sorting: O(N log N)
 * - Binary search: O(log N)
 * - Check step: O(N^2)
 */
function getMaxItems(items, wallets, vouchers, voucherValue) {
    // Step 1: Sort items and wallets ascending for greedy selection.
    const sortedItems = [...items].sort((a, b) => a - b);
    const sortedWallets = [...wallets].sort((a, b) => a - b);

    // Binary search bounds: from 0 to the smaller array length
    let left = 0;
    let right = Math.min(sortedItems.length, sortedWallets.length);
    let maxBought = 0;

    // 2. Binary search on the number of items (k) - O(log N) loop
    while (left <= right) {
        const k = Math.floor((left + right) / 2);

        // --- CHECK: Can we buy exactly k items? ---
        // Select the k cheapest items and the k richest wallets.
        // Slice costs O(k) to copy.
        let currentWallets = sortedWallets.slice(-k);
        let vouchersUsed = 0;
        let possible = true;

        // Walk through the selected items from most expensive to cheapest.
        // This loop runs k times (worst case k = N).
        for (let i = k - 1; i >= 0; i--) {
            const item = sortedItems[i];

            // 1. Try without a voucher: find the first wallet >= item.
            // findIndex scans the array: O(N) per call.
            let idx = currentWallets.findIndex(w => w >= item);

            // 2. If that fails, try with a voucher.
            if (idx === -1 && vouchersUsed < vouchers) {
                // Also O(N).
                idx = currentWallets.findIndex(w => w + voucherValue >= item);
                if (idx !== -1) vouchersUsed++;
            }

            // If the most expensive remaining item cannot be bought, k is impossible.
            if (idx === -1) {
                possible = false;
                break;
            }

            // PERFORMANCE COST: array.splice()
            // Removing one element shifts all later elements left.
            // That shift is O(N), and inside an O(N) loop this makes the inner part O(N^2).
            currentWallets.splice(idx, 1);
        }

        // 3. Update binary search bounds
        if (possible) {
            maxBought = k;  // This k works, save it.
            left = k + 1;   // Try a larger value.
        } else {
            right = k - 1;  // Too many items, try fewer.
        }
    }

    return maxBought;
}

// --- Test Runner ---
const testCases = [
    {
        items: [1, 4, 4, 9, 9, 8],
        wallets: [5, 9, 4, 3, 1],
        vouchers: 2,
        voucherValue: 3,
        expected: 5
    },
    {
        items: [33, 58, 22, 87, 38],
        wallets: [84, 46, 17, 58, 98, 30, 56, 78, 48],
        vouchers: 0,
        voucherValue: 74,
        expected: 5
    },
    {
        items: [9, 9, 8, 8, 5, 5],
        wallets: [6, 6, 4, 2, 1],
        vouchers: 3,
        voucherValue: 5,
        expected: 4
    },
    {
        name: "Empty items and wallets",
        items: [],
        wallets: [],
        vouchers: 0,
        voucherValue: 5,
        expected: 0
    },
    {
        name: "No items",
        items: [],
        wallets: [5, 10],
        vouchers: 2,
        voucherValue: 3,
        expected: 0
    },
    {
        name: "No wallets",
        items: [1, 2],
        wallets: [],
        vouchers: 5,
        voucherValue: 10,
        expected: 0
    },
    {
        name: "Single exact match",
        items: [5],
        wallets: [5],
        vouchers: 0,
        voucherValue: 3,
        expected: 1
    },
    {
        name: "Single voucher sufficient",
        items: [6],
        wallets: [5],
        vouchers: 1,
        voucherValue: 2,
        expected: 1
    },
    {
        name: "Single voucher insufficient",
        items: [7],
        wallets: [5],
        vouchers: 1,
        voucherValue: 1,
        expected: 0
    },
    {
        name: "More wallets than items",
        items: [2, 4],
        wallets: [1, 2, 5, 6],
        vouchers: 0,
        voucherValue: 3,
        expected: 2
    },
    {
        name: "More items than wallets",
        items: [3, 4, 5],
        wallets: [3, 3],
        vouchers: 2,
        voucherValue: 2,
        expected: 2
    },
    {
        name: "Voucher value zero",
        items: [3, 4],
        wallets: [3, 4],
        vouchers: 2,
        voucherValue: 0,
        expected: 2
    },
    {
        name: "Voucher bigger than any item",
        items: [5, 6],
        wallets: [1, 1],
        vouchers: 2,
        voucherValue: 10,
        expected: 2
    },
    {
        name: "Limited vouchers",
        items: [6, 6, 6],
        wallets: [5, 5, 5],
        vouchers: 2,
        voucherValue: 1,
        expected: 2
    },
    {
        name: "Duplicates and exact fit",
        items: [2, 2, 2],
        wallets: [2, 2, 2],
        vouchers: 0,
        voucherValue: 1,
        expected: 3
    },
    {
        name: "Need voucher for expensive item",
        items: [3, 8, 8],
        wallets: [3, 8, 5],
        vouchers: 1,
        voucherValue: 3,
        expected: 3
    },
    {
        name: "Stress test - big dataset",
        items: Array(3000).fill(1),
        wallets: Array(3000).fill(1),
        vouchers: 0,
        voucherValue: 1,
        expected: 3000
    },
    {
        name: "Stress test - larger dataset",
        items: Array(15000).fill(1),
        wallets: Array(15000).fill(1),
        vouchers: 0,
        voucherValue: 1,
        expected: 15000
    },
    {
        name: "Stress test - huge dataset",
        items: Array(30000).fill(1),
        wallets: Array(30000).fill(1),
        vouchers: 0,
        voucherValue: 1,
        expected: 30000
    }
];

console.log("--- Run: Max Items Simple (N^2 log N) Algorithm ---");

testCases.forEach((tc, i) => {
    console.time(`Test Case ${i + 1}`);
    const result = getMaxItems(tc.items, tc.wallets, tc.vouchers, tc.voucherValue);
    console.timeEnd(`Test Case ${i + 1}`);
    const status = result === tc.expected ? "✅ PASS" : "❌ FAIL";
    const name = tc.name ? ` (${tc.name})` : "";
    console.log(`Test Case ${i + 1}${name}: Expected ${tc.expected}, Got ${result} -> ${status}`);
});