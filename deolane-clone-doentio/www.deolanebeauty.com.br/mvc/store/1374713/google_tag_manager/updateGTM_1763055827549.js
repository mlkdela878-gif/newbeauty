	var updateData = {"visitorLoginState":"No","visitorId":"b39id8911u9ove1pf13q2r9cb1","visitorSessionID":"b39id8911u9ove1pf13q2r9cb1","visitorType":"new customer","visitorLifetimeValue":0};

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
