	var updateData = {"visitorLoginState":"No","visitorId":"6glvg1ra0l7kfn9pbde2juk2ee","visitorSessionID":"6glvg1ra0l7kfn9pbde2juk2ee","visitorType":"new customer","visitorLifetimeValue":0};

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
