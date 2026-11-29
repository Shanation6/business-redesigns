const {test}=require('node:test');
const assert=require('node:assert/strict');
const {validateStay}=require('./app.js');
test('rejects departure on or before arrival',()=>{
  assert.match(validateStay('2026-12-01','2026-12-01',2,'2026-11-29'),/позже/);
  assert.match(validateStay('2026-12-02','2026-12-01',2,'2026-11-29'),/позже/);
});
test('rejects past, invalid dates and unsupported guests',()=>{
  assert.ok(validateStay('2026-11-28','2026-12-01',2,'2026-11-29'));
  assert.ok(validateStay('2026-02-30','2026-12-01',2,'2026-01-01'));
  assert.ok(validateStay('2026-12-01','2026-12-03',0,'2026-11-29'));
});
test('accepts today and a later departure',()=>{
  assert.equal(validateStay('2026-11-29','2026-12-01',2,'2026-11-29'),'');
});
