/**
 * Shared test cases for wallet-voucher-problem solutions.
 * Used by both max-items-simple.js and max-items-optimal.js
 */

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

module.exports = testCases;
