	var updateData = {"visitorLoginState":"No","visitorId":"t3dpkgm5rfkjokpnaok2omg288","visitorSessionID":"t3dpkgm5rfkjokpnaok2omg288","visitorType":"new customer","visitorLifetimeValue":0};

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
