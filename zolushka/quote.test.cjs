const test=require('node:test');const assert=require('node:assert/strict');
const {estimate}=require('./quote.js');
test('uses published minimum and tariff rather than fake low price',()=>{assert.equal(estimate('express',30),10000);assert.equal(estimate('general',100),20000);assert.equal(estimate('repair',100),25000);});
test('rejects unsupported services and invalid areas',()=>{for(const value of [0,-1,NaN,Infinity,''])assert.throws(()=>estimate('general',value));assert.throws(()=>estimate('unknown',40));});
