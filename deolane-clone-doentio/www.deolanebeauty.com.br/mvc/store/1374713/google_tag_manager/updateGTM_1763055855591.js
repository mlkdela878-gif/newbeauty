	var updateData = {"visitorLoginState":"No","visitorId":"o2qfsmnjhv9ageqqvvtaar8jg6","visitorSessionID":"o2qfsmnjhv9ageqqvvtaar8jg6","visitorType":"new customer","visitorLifetimeValue":0};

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
