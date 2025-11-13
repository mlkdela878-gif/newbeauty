	var updateData = {"visitorLoginState":"No","visitorId":"2b6n05s9pjpinht14r7f7q9orv","visitorSessionID":"2b6n05s9pjpinht14r7f7q9orv","visitorType":"new customer","visitorLifetimeValue":0};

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
