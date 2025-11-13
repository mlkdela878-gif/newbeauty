	var updateData = {"visitorLoginState":"No","visitorId":"u23di40fra6s90rs4tjl07hsqg","visitorSessionID":"u23di40fra6s90rs4tjl07hsqg","visitorType":"new customer","visitorLifetimeValue":0};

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
