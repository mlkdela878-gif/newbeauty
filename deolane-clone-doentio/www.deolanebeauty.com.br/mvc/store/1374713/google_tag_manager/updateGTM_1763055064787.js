	var updateData = {"visitorLoginState":"No","visitorId":"fl5uou3ed11dgeth9mak4b1m90","visitorSessionID":"fl5uou3ed11dgeth9mak4b1m90","visitorType":"new customer","visitorLifetimeValue":0};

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
