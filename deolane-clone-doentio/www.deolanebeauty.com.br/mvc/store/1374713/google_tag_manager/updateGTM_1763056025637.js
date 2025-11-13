	var updateData = {"visitorLoginState":"No","visitorId":"1r80a82u31m88d5tjmaj1j11pi","visitorSessionID":"1r80a82u31m88d5tjmaj1j11pi","visitorType":"new customer","visitorLifetimeValue":0};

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
