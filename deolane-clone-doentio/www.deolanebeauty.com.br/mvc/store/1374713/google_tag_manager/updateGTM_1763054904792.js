	var updateData = {"visitorLoginState":"No","visitorId":"fcqm9qqq1c2tl3qccd6la3ccad","visitorSessionID":"fcqm9qqq1c2tl3qccd6la3ccad","visitorType":"new customer","visitorLifetimeValue":0};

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
