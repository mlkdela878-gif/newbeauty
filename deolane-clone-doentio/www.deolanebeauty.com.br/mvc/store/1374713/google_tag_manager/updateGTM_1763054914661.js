	var updateData = {"visitorLoginState":"No","visitorId":"3hfa2ukvr7urh3a9lpnom7ca9c","visitorSessionID":"3hfa2ukvr7urh3a9lpnom7ca9c","visitorType":"new customer","visitorLifetimeValue":0};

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
