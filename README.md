# Wallet + Voucher Maximum Items

This repository contains two JavaScript solutions for the same shopping problem:
- `max-items-simple.js`: simpler implementation with higher time complexity
- `max-items-optimal.js`: more advanced implementation with better asymptotic performance

## Problem

Given:
- `items`: array of item costs
- `wallets`: array of wallet values
- `vouchers`: maximum number of vouchers available
- `voucherValue`: amount each voucher adds to a wallet

Each wallet can buy at most one item. A voucher can be used once to increase a wallet's effective value.

The goal is to compute the maximum number of items that can be bought.

## Solutions

### `max-items-simple.js`
- Approach: binary search on the number of items `k`, then greedy check each candidate.
- Implementation: use `findIndex` + `splice()` to remove used wallets.
- Complexity: `O(N^2 log N)`.
- Good when you want a straightforward implementation and the input size is moderate.

### `max-items-optimal.js`
- Approach: binary search on `k`, then greedy feasibility check with DSU to skip used wallets.
- Implementation: uses a disjoint-set structure with path compression and `lowerBound` binary search.
- Complexity: `O(N log^2 N)`.
- Better for larger inputs, but more complex to understand.

## Run

```bash
node max-items-simple.js
node max-items-optimal.js
```

Each file includes the provided test cases plus additional stress tests.

## Implementation Details

### AI-First Development Approach
This solution was developed using an **AI-first methodology** with iterative refinement:

- **GitHub Copilot** was the primary LLM agent used for:
  - Algorithm design and architecture
  - Code generation and optimization
  - Complexity analysis
  - Comment and documentation refinement
  - Test case generation and validation

- **ChatGPT (OpenAI)** and **Google Gemini Pro** used for:
  - Additional code review and validation
  - Alternative algorithm exploration
  - Problem understanding and edge-case identification
  - Cross-validation of complexity claims

### Development Process
1. **Initial Problem Analysis**: Understand constraints and design space
2. **Algorithm Proposal**: AI agent suggests multiple approaches with complexity analysis
3. **Implementation**: Code is written and tested incrementally
4. **Manual Code Review**: Human verification of logic, edge cases, and correctness
5. **Unit Test Expansion**: AI agent generates logical edge-case tests based on problem understanding
6. **Validation Loop**: Run tests, identify failures, update code or tests accordingly

### Iterative Validation
- Both implementations pass all original test cases
- Additional edge-case tests were added to ensure robustness:
  - Empty inputs
  - Single-item scenarios
  - Voucher boundary conditions
  - Duplicates and exact-fit cases
  - Greedy decision validation
- Stress tests validate complexity predictions

### Next Steps
- **Add More Unit Tests**: Continue expanding test coverage based on deeper problem understanding
- **Error-Driven Fixes**: When a test fails:
  - Review the test case logic
  - Update implementation incrementally (with AI agent assistance or manually)
  - Re-run full test suite
  - Document the fix
- **Performance Tuning**: Optimize constant factors if needed for production use
- **Edge Case Discovery**: Continuously identify and add new logical edge cases
