	var updateData = {"visitorLoginState":"No","visitorId":"3fk5uoc7ks0pbs2d4de39rg2ao","visitorSessionID":"3fk5uoc7ks0pbs2d4de39rg2ao","visitorType":"new customer","visitorLifetimeValue":0};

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
