	var updateData = {"visitorLoginState":"No","visitorId":"7euffspblkuk4rfhob5ajuep1k","visitorSessionID":"7euffspblkuk4rfhob5ajuep1k","visitorType":"new customer","visitorLifetimeValue":0};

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
