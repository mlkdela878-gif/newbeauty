	var updateData = {"visitorLoginState":"No","visitorId":"1gq8lb72g6tbuc23ehi1g9rf6n","visitorSessionID":"1gq8lb72g6tbuc23ehi1g9rf6n","visitorType":"new customer","visitorLifetimeValue":0};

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
