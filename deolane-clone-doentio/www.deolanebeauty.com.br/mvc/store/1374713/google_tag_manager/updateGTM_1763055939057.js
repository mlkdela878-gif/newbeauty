	var updateData = {"visitorLoginState":"No","visitorId":"i02c8e8l99pu18qj46qs6f3kqi","visitorSessionID":"i02c8e8l99pu18qj46qs6f3kqi","visitorType":"new customer","visitorLifetimeValue":0};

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
