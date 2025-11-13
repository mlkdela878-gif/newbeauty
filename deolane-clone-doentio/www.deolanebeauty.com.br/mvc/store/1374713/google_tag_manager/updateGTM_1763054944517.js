	var updateData = {"visitorLoginState":"No","visitorId":"ok2m0s285j86n8gh5lav3ktgdh","visitorSessionID":"ok2m0s285j86n8gh5lav3ktgdh","visitorType":"new customer","visitorLifetimeValue":0};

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
