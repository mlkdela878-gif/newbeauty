	var updateData = {"visitorLoginState":"No","visitorId":"ljqrahjto1bvn6ef6en7mrkeq0","visitorSessionID":"ljqrahjto1bvn6ef6en7mrkeq0","visitorType":"new customer","visitorLifetimeValue":0};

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
