	var updateData = {"visitorLoginState":"No","visitorId":"6pqkkopvocf8lnsm0cdcal6t9m","visitorSessionID":"6pqkkopvocf8lnsm0cdcal6t9m","visitorType":"new customer","visitorLifetimeValue":0};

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
