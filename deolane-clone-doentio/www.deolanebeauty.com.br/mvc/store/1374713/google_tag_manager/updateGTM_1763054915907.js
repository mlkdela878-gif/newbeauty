	var updateData = {"visitorLoginState":"No","visitorId":"pjgje77mtoidhpflmmint2joqv","visitorSessionID":"pjgje77mtoidhpflmmint2joqv","visitorType":"new customer","visitorLifetimeValue":0};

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
