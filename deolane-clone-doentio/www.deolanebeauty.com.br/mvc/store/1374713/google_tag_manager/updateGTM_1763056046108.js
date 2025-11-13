	var updateData = {"visitorLoginState":"No","visitorId":"kqpdl4u76sp9q0bt2e9rf2mqrn","visitorSessionID":"kqpdl4u76sp9q0bt2e9rf2mqrn","visitorType":"new customer","visitorLifetimeValue":0};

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
