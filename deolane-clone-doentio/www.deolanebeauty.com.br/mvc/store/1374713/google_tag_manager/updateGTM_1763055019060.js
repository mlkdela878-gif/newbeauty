	var updateData = {"visitorLoginState":"No","visitorId":"ijft5389ge0seg0er9kj7qihoo","visitorSessionID":"ijft5389ge0seg0er9kj7qihoo","visitorType":"new customer","visitorLifetimeValue":0};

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
