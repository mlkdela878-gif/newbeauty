	var updateData = {"visitorLoginState":"No","visitorId":"lq11sd42i1s2g7kdt6ju5m8aig","visitorSessionID":"lq11sd42i1s2g7kdt6ju5m8aig","visitorType":"new customer","visitorLifetimeValue":0};

window.onload = function() {
	var eventObj = {
	"event": "tray.updateGTM"
	};
	updateData = jQuery.extend(updateData, {
		"siteSearchFrom": document.referrer
	});
	dataLayer.push(jQuery.extend(eventObj, updateData));

	console.info('[DataLayer] UpdateGTM executed.')
};
