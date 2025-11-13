	var updateData = {"visitorLoginState":"No","visitorId":"v1frb3ajhe8pliealj57cff001","visitorSessionID":"v1frb3ajhe8pliealj57cff001","visitorType":"new customer","visitorLifetimeValue":0};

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
