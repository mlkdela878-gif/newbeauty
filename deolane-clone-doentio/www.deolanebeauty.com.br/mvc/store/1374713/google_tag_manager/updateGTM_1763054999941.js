	var updateData = {"visitorLoginState":"No","visitorId":"lccpc1vhmllpo202mod5u91ptn","visitorSessionID":"lccpc1vhmllpo202mod5u91ptn","visitorType":"new customer","visitorLifetimeValue":0};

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
