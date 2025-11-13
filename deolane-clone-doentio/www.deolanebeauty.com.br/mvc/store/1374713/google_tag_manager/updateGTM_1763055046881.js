	var updateData = {"visitorLoginState":"No","visitorId":"5c1s6iaptbarpnt7odf7hhkjes","visitorSessionID":"5c1s6iaptbarpnt7odf7hhkjes","visitorType":"new customer","visitorLifetimeValue":0};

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
