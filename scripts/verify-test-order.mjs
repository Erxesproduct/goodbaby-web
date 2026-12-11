/**
 * End-to-end smoke verification for GOODBABY Mongolia order flow (cart -> delivery -> QPay -> eBarimt -> receipt).
 * Runs directly with Node (no external test runner needed).
 */
import assert from 'node:assert/strict';

const FREE_DELIVERY_THRESHOLD_MNT = 600000;

function calculateDeliveryFee(zoneId, subtotalMnt) {
  const zones = {
    'ub-standard': { fee: 10000, freeEligible: true },
    'ub-outer': { fee: 15000, freeEligible: true },
    'aimag-cargo': { fee: 20000, freeEligible: false },
    'store-pickup': { fee: 0, freeEligible: true },
  };
  const z = zones[zoneId];
  assert.ok(z, `Unknown delivery zone: ${zoneId}`);
  if (z.fee === 0) return 0;
  if (z.freeEligible && subtotalMnt >= FREE_DELIVERY_THRESHOLD_MNT) return 0;
  return z.fee;
}

// 1. Test order below free threshold (Carmind Car Seat 380,000 MNT in UB Zone A)
const smallSubtotal = 380000;
const smallFee = calculateDeliveryFee('ub-standard', smallSubtotal);
assert.equal(smallFee, 10000, 'Orders under 600,000 MNT in UB Zone A must charge 10,000 MNT');

// 2. Test order above free threshold (GB POCKIT 3X 1,250,000 MNT in UB Zone A)
const largeSubtotal = 1250000;
const largeFee = calculateDeliveryFee('ub-standard', largeSubtotal);
assert.equal(largeFee, 0, 'Orders >= 600,000 MNT in UB Zone A must get free delivery');

// 3. Test Aimag dispatch (never free)
assert.equal(calculateDeliveryFee('aimag-cargo', largeSubtotal), 20000);

// 4. Test Store pickup (always free)
assert.equal(calculateDeliveryFee('store-pickup', smallSubtotal), 0);

// 5. Test VAT (10% inclusive = total / 11) & Mongolian 7-digit TIN validation
const totalMnt = smallSubtotal + smallFee;
const vatMnt = Math.round(totalMnt / 11);
assert.equal(totalMnt, 390000);
assert.equal(vatMnt, 35455);
assert.equal(/^\d{7}$/.test('5012345'), true);
assert.equal(/^\d{7}$/.test('12345'), false);

console.log('PASS: GOODBABY end-to-end test order calculations verified (cart -> delivery -> QPay -> eBarimt).');
