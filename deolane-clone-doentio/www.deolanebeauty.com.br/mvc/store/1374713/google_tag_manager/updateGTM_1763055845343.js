	var updateData = {"visitorLoginState":"No","visitorId":"tbi2vaf86bmld9jr8grnkbpu11","visitorSessionID":"tbi2vaf86bmld9jr8grnkbpu11","visitorType":"new customer","visitorLifetimeValue":0};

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
