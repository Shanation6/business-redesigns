(function(root){
 'use strict';
 const rates={express:150,general:200,repair:250,eco:350};
 function estimate(service,area){const value=Number(area);if(!rates[service]||!Number.isFinite(value)||value<=0)throw new RangeError('Укажите площадь больше нуля');return Math.max(10000,Math.ceil(value*rates[service]));}
 const api={estimate};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CleanQuote=api;
})(typeof window!=='undefined'?window:globalThis);
