	var updateData = {"visitorLoginState":"No","visitorId":"56kkmbetpjc4npudo63dh0i93r","visitorSessionID":"56kkmbetpjc4npudo63dh0i93r","visitorType":"new customer","visitorLifetimeValue":0};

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
