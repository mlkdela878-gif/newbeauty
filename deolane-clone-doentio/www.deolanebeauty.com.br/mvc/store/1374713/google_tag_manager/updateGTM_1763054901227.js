	var updateData = {"visitorLoginState":"No","visitorId":"k2vbj6vfmhmh8lbaqcqevicipe","visitorSessionID":"k2vbj6vfmhmh8lbaqcqevicipe","visitorType":"new customer","visitorLifetimeValue":0};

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
