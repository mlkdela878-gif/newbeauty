	var updateData = {"visitorLoginState":"No","visitorId":"1fthif2t3uaqhra5b1s9v94ils","visitorSessionID":"1fthif2t3uaqhra5b1s9v94ils","visitorType":"new customer","visitorLifetimeValue":0};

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
