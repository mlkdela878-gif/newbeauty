	var updateData = {"visitorLoginState":"No","visitorId":"ado1hpvalgoofat483ipj1q2pt","visitorSessionID":"ado1hpvalgoofat483ipj1q2pt","visitorType":"new customer","visitorLifetimeValue":0};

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
