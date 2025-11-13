	var updateData = {"visitorLoginState":"No","visitorId":"10iioto1vh4qp9hqo0bfpdbbat","visitorSessionID":"10iioto1vh4qp9hqo0bfpdbbat","visitorType":"new customer","visitorLifetimeValue":0};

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
