	var updateData = {"visitorLoginState":"No","visitorId":"csfbguru2rpaebgc552uhdf0e2","visitorSessionID":"csfbguru2rpaebgc552uhdf0e2","visitorType":"new customer","visitorLifetimeValue":0};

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
