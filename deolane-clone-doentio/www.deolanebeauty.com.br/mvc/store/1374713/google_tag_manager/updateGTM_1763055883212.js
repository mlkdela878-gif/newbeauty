	var updateData = {"visitorLoginState":"No","visitorId":"4p0824and3uuh33kcdb0hgnnac","visitorSessionID":"4p0824and3uuh33kcdb0hgnnac","visitorType":"new customer","visitorLifetimeValue":0};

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
