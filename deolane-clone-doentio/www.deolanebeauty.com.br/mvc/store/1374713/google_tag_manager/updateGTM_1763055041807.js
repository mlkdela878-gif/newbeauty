	var updateData = {"visitorLoginState":"No","visitorId":"q0k90a2rmpvgllldd2n6a1u2vs","visitorSessionID":"q0k90a2rmpvgllldd2n6a1u2vs","visitorType":"new customer","visitorLifetimeValue":0};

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
