	var updateData = {"visitorLoginState":"No","visitorId":"d53b267gl8o2jd9s2ktrln817n","visitorSessionID":"d53b267gl8o2jd9s2ktrln817n","visitorType":"new customer","visitorLifetimeValue":0};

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
