	var updateData = {"visitorLoginState":"No","visitorId":"buct7242dffrqnl7dia6k3620r","visitorSessionID":"buct7242dffrqnl7dia6k3620r","visitorType":"new customer","visitorLifetimeValue":0};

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
