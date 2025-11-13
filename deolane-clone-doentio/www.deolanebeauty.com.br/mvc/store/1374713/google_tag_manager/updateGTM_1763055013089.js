	var updateData = {"visitorLoginState":"No","visitorId":"6jinjt4h52j0r0kk04lgji9veh","visitorSessionID":"6jinjt4h52j0r0kk04lgji9veh","visitorType":"new customer","visitorLifetimeValue":0};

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
