	var updateData = {"visitorLoginState":"No","visitorId":"5vdggq97o7qqevtphu24l99qv5","visitorSessionID":"5vdggq97o7qqevtphu24l99qv5","visitorType":"new customer","visitorLifetimeValue":0};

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
