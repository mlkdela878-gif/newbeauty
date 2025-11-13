	var updateData = {"visitorLoginState":"No","visitorId":"76h4qsok89h2f4ms3tnk07hm6r","visitorSessionID":"76h4qsok89h2f4ms3tnk07hm6r","visitorType":"new customer","visitorLifetimeValue":0};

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
