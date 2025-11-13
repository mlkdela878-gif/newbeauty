	var updateData = {"visitorLoginState":"No","visitorId":"pimbadhas054888q9hb1fa6ru2","visitorSessionID":"pimbadhas054888q9hb1fa6ru2","visitorType":"new customer","visitorLifetimeValue":0};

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
