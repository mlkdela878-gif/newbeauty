	var updateData = {"visitorLoginState":"No","visitorId":"rcbtr4th4na6b0r4hl7u5ffacc","visitorSessionID":"rcbtr4th4na6b0r4hl7u5ffacc","visitorType":"new customer","visitorLifetimeValue":0};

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
