	var updateData = {"visitorLoginState":"No","visitorId":"jphs9dfuk9dk839hhgo48uerqq","visitorSessionID":"jphs9dfuk9dk839hhgo48uerqq","visitorType":"new customer","visitorLifetimeValue":0};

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
