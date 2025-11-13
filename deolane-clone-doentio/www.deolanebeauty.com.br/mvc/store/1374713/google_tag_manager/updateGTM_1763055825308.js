	var updateData = {"visitorLoginState":"No","visitorId":"5rutjc3k4i4lldkprfem33v6lq","visitorSessionID":"5rutjc3k4i4lldkprfem33v6lq","visitorType":"new customer","visitorLifetimeValue":0};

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
