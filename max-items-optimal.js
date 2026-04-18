/**
 * Returns the maximum number of items that can be bought.
 * 
 * Problem: Given lists of item prices and wallet amounts, plus a limited number of vouchers
 * that reduce an item's price by 'voucherValue', find the maximum number of items that can be purchased.
 * Each item must be bought with exactly one wallet (optionally using one voucher per item).
 * 
 * Architecture: Binary Search for Answer + DSU-based Greedy Check.
 * - Binary search on the number of items k (0 to min(n, m)).
 * - For each k, check if it's possible using greedy assignment with DSU for efficiency.
 * 
 * Overall Complexity: O(n log^2 n) where n = max(len(items), len(wallets))
 * - Sorting: O(n log n)
 * - Binary search: O(log n) iterations
 * - Each feasibility check: O(k log k) with k <= n
 */
function getMaxItems(items, wallets, vouchers, voucherValue) {
  // Step 1: Sort arrays to prepare for binary search and greedy selection
  // Sorting items ascending allows us to pick the cheapest k items easily.
  // Sorting wallets ascending lets us pick the richest k wallets.
  const sortedItems = [...items].sort((a, b) => a - b);
  const sortedWallets = [...wallets].sort((a, b) => a - b);

  // Binary search bounds: k from 0 to the smaller of the two array lengths
  let left = 0;
  let right = Math.min(sortedItems.length, sortedWallets.length);
  let result = 0; // Will store the maximum feasible k

  // Step 2: Binary search to find the largest k where buying k items is possible
  while (left <= right) {
    const mid = Math.floor((left + right) / 2); // Midpoint k to test

    // Check if we can buy 'mid' items
    if (canBuyDSU(mid, sortedItems, sortedWallets, vouchers, voucherValue)) {
      result = mid; // This k works, try larger
      left = mid + 1;
    } else {
      right = mid - 1; // This k doesn't work, try smaller
    }
  }

  return result;
}

/**
 * Feasibility check: Can we buy exactly k items?
 * 
 * Approach: Greedy assignment using DSU.
 * - Take the k cheapest items and k richest wallets.
 * - Assign each item (starting from most expensive) to the smallest available wallet that can afford it.
 * - Use vouchers only when necessary.
 * - DSU helps find the next available wallet efficiently.
 * 
 * Time: O(k log k) amortized
 */
function canBuyDSU(k, sortedItems, sortedWallets, maxVouchers, voucherValue) {
  if (k === 0) return true; // Base case: buying 0 items is always possible

  // Select the k cheapest items and k richest wallets for testing
  const itemsToBuy = sortedItems.slice(0, k); // First k (cheapest)
  const walletsToUse = sortedWallets.slice(-k); // Last k (richest)

  // DSU setup: parent[i] points to the next available wallet index
  // Indices 0 to k-1 are wallets, k is a sentinel (no more wallets)
  const parent = Array.from({ length: k + 1 }, (_, i) => i);

  // Iterative find with path compression (avoids recursion stack overflow)
  function find(x) {
    let root = x;
    while (parent[root] !== root) {
      root = parent[root];
    }
    // Path compression: update pointers
    while (parent[x] !== root) {
      let next = parent[x];
      parent[x] = root;
      x = next;
    }
    return root;
  }

  // Union: link x to y (used to skip a wallet by pointing to the next)
  function union(x, y) {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) parent[rootX] = rootY;
  }

  let vouchersUsed = 0; // Track vouchers used

  // Step 3: Process items from most expensive to cheapest (greedy choice)
  // This ensures we use vouchers on the hardest items first
  for (let i = k - 1; i >= 0; i--) {
    const item = itemsToBuy[i];

    // Option 1: Try to buy without voucher - find smallest available wallet >= item
    let idx = lowerBound(walletsToUse, item); // First wallet >= item
    idx = find(idx); // Get the actual next available index

    if (idx < k) { // Found an available wallet
      union(idx, idx + 1); // Mark this wallet used, point to next
      continue; // Item bought, move to next
    }

    // Option 2: Try with voucher - find smallest available wallet >= (item - voucherValue)
    if (vouchersUsed < maxVouchers) {
      let vIdx = lowerBound(walletsToUse, item - voucherValue);
      vIdx = find(vIdx);

      if (vIdx < k) { // Found with voucher
        union(vIdx, vIdx + 1);
        vouchersUsed++;
        continue;
      }
    }

    // If neither option works, cannot buy k items
    return false;
  }

  return true; // All items could be bought
}

/**
 * Binary search helper: Find the leftmost index where arr[index] >= target
 * Time: O(log k)
 */
function lowerBound(arr, target) {
  let left = 0;
  let right = arr.length;

  while (left < right) {
    const mid = (left + right) >> 1; // Integer division
    if (arr[mid] < target) left = mid + 1;
    else right = mid;
  }

  return left; // If no element >= target, returns arr.length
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

console.log("--- Run: Max Items Optimal (N log^2 N) Algorithm ---");

testCases.forEach((tc, i) => {
  console.time(`Test Case ${i + 1}`);
  const result = getMaxItems(tc.items, tc.wallets, tc.vouchers, tc.voucherValue);
  console.timeEnd(`Test Case ${i + 1}`);
  const status = result === tc.expected ? "✅ PASS" : "❌ FAIL";
  const name = tc.name ? ` (${tc.name})` : "";
  console.log(`Test Case ${i + 1}${name}: Expected ${tc.expected}, Got ${result} -> ${status}`);
});