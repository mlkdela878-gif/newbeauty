	var updateData = {"visitorLoginState":"No","visitorId":"ur7aq5k9e1ditcoithk75ujmed","visitorSessionID":"ur7aq5k9e1ditcoithk75ujmed","visitorType":"new customer","visitorLifetimeValue":0};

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
