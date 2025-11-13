	var updateData = {"visitorLoginState":"No","visitorId":"koegcjta3ih0a6sa2mlgg7hrjb","visitorSessionID":"koegcjta3ih0a6sa2mlgg7hrjb","visitorType":"new customer","visitorLifetimeValue":0};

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
