	var updateData = {"visitorLoginState":"No","visitorId":"88hhf9hjt6cmrskema0jg3fnm1","visitorSessionID":"88hhf9hjt6cmrskema0jg3fnm1","visitorType":"new customer","visitorLifetimeValue":0};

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
