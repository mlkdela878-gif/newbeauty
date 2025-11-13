	var updateData = {"visitorLoginState":"No","visitorId":"rhs6aqu9ctqncm3frn9tcql9u8","visitorSessionID":"rhs6aqu9ctqncm3frn9tcql9u8","visitorType":"new customer","visitorLifetimeValue":0};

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
