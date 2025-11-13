	var updateData = {"visitorLoginState":"No","visitorId":"dhpcrubuggbo91c67j6st7v61m","visitorSessionID":"dhpcrubuggbo91c67j6st7v61m","visitorType":"new customer","visitorLifetimeValue":0};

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
