	var updateData = {"visitorLoginState":"No","visitorId":"n8lpu6mtqohu1fro97ci8nnsno","visitorSessionID":"n8lpu6mtqohu1fro97ci8nnsno","visitorType":"new customer","visitorLifetimeValue":0};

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
