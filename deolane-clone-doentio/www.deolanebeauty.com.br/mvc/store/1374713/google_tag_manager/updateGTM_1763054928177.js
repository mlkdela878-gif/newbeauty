	var updateData = {"visitorLoginState":"No","visitorId":"qbk30icivhari5kec9qt0uob6k","visitorSessionID":"qbk30icivhari5kec9qt0uob6k","visitorType":"new customer","visitorLifetimeValue":0};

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
