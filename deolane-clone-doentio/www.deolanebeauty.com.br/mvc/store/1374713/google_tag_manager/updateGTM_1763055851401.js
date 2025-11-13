	var updateData = {"visitorLoginState":"No","visitorId":"gk4u9br6c0q8flc1u5em8ajpgu","visitorSessionID":"gk4u9br6c0q8flc1u5em8ajpgu","visitorType":"new customer","visitorLifetimeValue":0};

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
