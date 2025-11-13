	var updateData = {"visitorLoginState":"No","visitorId":"o08mc67lmj7d3sugqgp3mltrel","visitorSessionID":"o08mc67lmj7d3sugqgp3mltrel","visitorType":"new customer","visitorLifetimeValue":0};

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
