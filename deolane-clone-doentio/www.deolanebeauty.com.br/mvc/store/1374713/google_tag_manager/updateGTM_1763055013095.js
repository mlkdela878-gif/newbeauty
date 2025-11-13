	var updateData = {"visitorLoginState":"No","visitorId":"rr50qi9211rvk3l7km9ekske3v","visitorSessionID":"rr50qi9211rvk3l7km9ekske3v","visitorType":"new customer","visitorLifetimeValue":0};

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
