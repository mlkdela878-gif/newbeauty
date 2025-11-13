	var updateData = {"visitorLoginState":"No","visitorId":"ldd80oepr6j9881e8prdbg0dis","visitorSessionID":"ldd80oepr6j9881e8prdbg0dis","visitorType":"new customer","visitorLifetimeValue":0};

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
