	var updateData = {"visitorLoginState":"No","visitorId":"kk8fnfmejfc7if6897hseg7jsi","visitorSessionID":"kk8fnfmejfc7if6897hseg7jsi","visitorType":"new customer","visitorLifetimeValue":0};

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
