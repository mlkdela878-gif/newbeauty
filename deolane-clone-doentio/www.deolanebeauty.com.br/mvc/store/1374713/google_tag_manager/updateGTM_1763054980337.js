	var updateData = {"visitorLoginState":"No","visitorId":"flnrrh6sa84rkotpeui9ugu7rc","visitorSessionID":"flnrrh6sa84rkotpeui9ugu7rc","visitorType":"new customer","visitorLifetimeValue":0};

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
