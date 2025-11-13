	var updateData = {"visitorLoginState":"No","visitorId":"6vfmr6svt45tfrh0njjqvm5md9","visitorSessionID":"6vfmr6svt45tfrh0njjqvm5md9","visitorType":"new customer","visitorLifetimeValue":0};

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
