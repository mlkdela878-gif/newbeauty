	var updateData = {"visitorLoginState":"No","visitorId":"efq0gln24n8otn738oms45i5pr","visitorSessionID":"efq0gln24n8otn738oms45i5pr","visitorType":"new customer","visitorLifetimeValue":0};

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
