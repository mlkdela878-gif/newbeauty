	var updateData = {"visitorLoginState":"No","visitorId":"90eg4jqlhm1kfepb57p2nclf0m","visitorSessionID":"90eg4jqlhm1kfepb57p2nclf0m","visitorType":"new customer","visitorLifetimeValue":0};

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
