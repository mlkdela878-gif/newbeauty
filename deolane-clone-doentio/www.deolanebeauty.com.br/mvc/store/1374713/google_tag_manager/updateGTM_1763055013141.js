	var updateData = {"visitorLoginState":"No","visitorId":"928msmt9h9ee0u8ib7v8vj6p6p","visitorSessionID":"928msmt9h9ee0u8ib7v8vj6p6p","visitorType":"new customer","visitorLifetimeValue":0};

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
