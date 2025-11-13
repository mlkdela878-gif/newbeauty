	var updateData = {"visitorLoginState":"No","visitorId":"4o527lc914mdde2gkcf7buafb8","visitorSessionID":"4o527lc914mdde2gkcf7buafb8","visitorType":"new customer","visitorLifetimeValue":0};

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
