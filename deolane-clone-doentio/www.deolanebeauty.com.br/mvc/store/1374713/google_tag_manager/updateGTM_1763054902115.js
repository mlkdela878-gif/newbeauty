	var updateData = {"visitorLoginState":"No","visitorId":"2iukhl7jg1agbnu91lba9lpuc4","visitorSessionID":"2iukhl7jg1agbnu91lba9lpuc4","visitorType":"new customer","visitorLifetimeValue":0};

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
