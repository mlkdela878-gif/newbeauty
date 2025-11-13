	var updateData = {"visitorLoginState":"No","visitorId":"fcf8tfj02hhhdcconbvl40k9sh","visitorSessionID":"fcf8tfj02hhhdcconbvl40k9sh","visitorType":"new customer","visitorLifetimeValue":0};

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
