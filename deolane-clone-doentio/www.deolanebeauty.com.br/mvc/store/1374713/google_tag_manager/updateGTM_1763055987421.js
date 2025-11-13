	var updateData = {"visitorLoginState":"No","visitorId":"19e6ssm1di2hjsfhnfuufp5lhq","visitorSessionID":"19e6ssm1di2hjsfhnfuufp5lhq","visitorType":"new customer","visitorLifetimeValue":0};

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
