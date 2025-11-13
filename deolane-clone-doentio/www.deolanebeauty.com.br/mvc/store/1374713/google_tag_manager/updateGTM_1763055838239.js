	var updateData = {"visitorLoginState":"No","visitorId":"1j5qr2q1vrl893p905foqkgmo9","visitorSessionID":"1j5qr2q1vrl893p905foqkgmo9","visitorType":"new customer","visitorLifetimeValue":0};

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
