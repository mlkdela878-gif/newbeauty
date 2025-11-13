	var updateData = {"visitorLoginState":"No","visitorId":"oqc3vmh4kserv5mkt5nr8dqnkl","visitorSessionID":"oqc3vmh4kserv5mkt5nr8dqnkl","visitorType":"new customer","visitorLifetimeValue":0};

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
