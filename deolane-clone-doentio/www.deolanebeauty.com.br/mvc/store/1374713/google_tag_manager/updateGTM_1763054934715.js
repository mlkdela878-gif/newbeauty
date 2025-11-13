	var updateData = {"visitorLoginState":"No","visitorId":"4ufb8i7al9ptcrdq8edvuemfvh","visitorSessionID":"4ufb8i7al9ptcrdq8edvuemfvh","visitorType":"new customer","visitorLifetimeValue":0};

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
