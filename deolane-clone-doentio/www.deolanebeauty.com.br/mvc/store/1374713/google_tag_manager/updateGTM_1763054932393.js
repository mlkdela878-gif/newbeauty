	var updateData = {"visitorLoginState":"No","visitorId":"se1ga24oqf6bjr2mjbi5v42klf","visitorSessionID":"se1ga24oqf6bjr2mjbi5v42klf","visitorType":"new customer","visitorLifetimeValue":0};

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
