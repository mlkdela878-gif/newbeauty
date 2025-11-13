	var updateData = {"visitorLoginState":"No","visitorId":"mouqqo2rpes2umhi3li7f8m3dq","visitorSessionID":"mouqqo2rpes2umhi3li7f8m3dq","visitorType":"new customer","visitorLifetimeValue":0};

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
