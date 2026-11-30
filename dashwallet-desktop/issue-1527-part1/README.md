# PiggyCards stock-only fix, desktop issue 1527

Before: exact PR base 910a2ab152fab4c58fc9efdaa0824d68d1b4ecb6, with the fixture's product call returning an empty list, which is what the base parser produced from the live response shape.
After: PR head 8464b661b6b68bf1c871dc7abf5ab8e5fe910cec, unmodified fixture. Fixture Books has no products in both, so it keeps the no-stock state.
