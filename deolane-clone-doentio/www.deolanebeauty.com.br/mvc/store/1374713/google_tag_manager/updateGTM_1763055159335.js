	var updateData = {"visitorLoginState":"No","visitorId":"eei2jfnst8up4pi763gqq8g8ju","visitorSessionID":"eei2jfnst8up4pi763gqq8g8ju","visitorType":"new customer","visitorLifetimeValue":0};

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
