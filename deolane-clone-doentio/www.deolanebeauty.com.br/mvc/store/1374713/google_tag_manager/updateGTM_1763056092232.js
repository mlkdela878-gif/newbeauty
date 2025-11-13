	var updateData = {"visitorLoginState":"No","visitorId":"7tt8nl84d55c5ngobopqi61eac","visitorSessionID":"7tt8nl84d55c5ngobopqi61eac","visitorType":"new customer","visitorLifetimeValue":0};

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
