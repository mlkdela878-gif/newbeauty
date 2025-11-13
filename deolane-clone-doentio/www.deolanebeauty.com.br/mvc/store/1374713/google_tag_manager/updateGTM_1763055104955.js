	var updateData = {"visitorLoginState":"No","visitorId":"uc6ropo37quegen7rpje4m5u0d","visitorSessionID":"uc6ropo37quegen7rpje4m5u0d","visitorType":"new customer","visitorLifetimeValue":0};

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
