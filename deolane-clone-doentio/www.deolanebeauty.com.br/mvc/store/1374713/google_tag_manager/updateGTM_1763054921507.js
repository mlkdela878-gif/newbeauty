	var updateData = {"visitorLoginState":"No","visitorId":"6v95grbn30jfj5qg4f6ia1o5e0","visitorSessionID":"6v95grbn30jfj5qg4f6ia1o5e0","visitorType":"new customer","visitorLifetimeValue":0};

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
