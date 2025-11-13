	var updateData = {"visitorLoginState":"No","visitorId":"7eu0norq2ncagga7vqk2ppkvg0","visitorSessionID":"7eu0norq2ncagga7vqk2ppkvg0","visitorType":"new customer","visitorLifetimeValue":0};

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
