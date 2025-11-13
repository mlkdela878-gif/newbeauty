	var updateData = {"visitorLoginState":"No","visitorId":"lm9g7at7v1u6c4edek7ebs3pcf","visitorSessionID":"lm9g7at7v1u6c4edek7ebs3pcf","visitorType":"new customer","visitorLifetimeValue":0};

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
