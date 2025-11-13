	var updateData = {"visitorLoginState":"No","visitorId":"lb40ojgjprbsg55654v1b0bbpt","visitorSessionID":"lb40ojgjprbsg55654v1b0bbpt","visitorType":"new customer","visitorLifetimeValue":0};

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
