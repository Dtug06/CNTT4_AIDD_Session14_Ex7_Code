const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateFee } = require('../src/fee');

test('Xe máy đúng bốn giờ', () => {
  assert.equal(calculateFee('motorbike', '07:30', '11:30'), 3000);
});
test('Xe máy làm tròn phần giờ lẻ', () => {
  assert.equal(calculateFee('motorbike', '07:30', '12:10'), 4000);
});
test('Xe máy tính đêm ngay 22 giờ', () => {
  assert.equal(calculateFee('motorbike', '18:00', '22:00'), 8000);
});
test('Xe máy chạm trần', () => {
  assert.equal(calculateFee('motorbike', '06:00', '23:00'), 15000);
});
test('Xe đạp thêm hai giờ', () => {
  assert.equal(calculateFee('bicycle', '07:00', '13:00'), 3000);
});
test('Xe đạp trả ban đêm', () => {
  assert.equal(calculateFee('bicycle', '21:00', '23:30'), 5000);
});
test('chỗ lạ: xe máy qua đêm trả sáng chỉ thu giá cơ bản', () => {
  assert.equal(calculateFee('motorbike', '21:00', '07:00'), 3000);
});
