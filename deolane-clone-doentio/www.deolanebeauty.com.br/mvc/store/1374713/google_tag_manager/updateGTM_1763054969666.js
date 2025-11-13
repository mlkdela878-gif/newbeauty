	var updateData = {"visitorLoginState":"No","visitorId":"b0f4r2hgngv4cjf2rq6qk10741","visitorSessionID":"b0f4r2hgngv4cjf2rq6qk10741","visitorType":"new customer","visitorLifetimeValue":0};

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
