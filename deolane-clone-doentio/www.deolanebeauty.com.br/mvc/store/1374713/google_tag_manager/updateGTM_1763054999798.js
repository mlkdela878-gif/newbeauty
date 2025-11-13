	var updateData = {"visitorLoginState":"No","visitorId":"9l0m4s6i9pqu89t7t44easfbm9","visitorSessionID":"9l0m4s6i9pqu89t7t44easfbm9","visitorType":"new customer","visitorLifetimeValue":0};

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
