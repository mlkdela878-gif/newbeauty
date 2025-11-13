	var updateData = {"visitorLoginState":"No","visitorId":"gb8nujei1st3052l88in4lbge8","visitorSessionID":"gb8nujei1st3052l88in4lbge8","visitorType":"new customer","visitorLifetimeValue":0};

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
