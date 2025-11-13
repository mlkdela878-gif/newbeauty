	var updateData = {"visitorLoginState":"No","visitorId":"jbr7sfc5sntgmd9ei2spa8v5pj","visitorSessionID":"jbr7sfc5sntgmd9ei2spa8v5pj","visitorType":"new customer","visitorLifetimeValue":0};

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
