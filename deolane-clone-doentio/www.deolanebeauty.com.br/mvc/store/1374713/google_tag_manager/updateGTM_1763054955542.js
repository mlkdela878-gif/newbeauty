	var updateData = {"visitorLoginState":"No","visitorId":"tq6ucjpretdtap2fc9qe9b3uo0","visitorSessionID":"tq6ucjpretdtap2fc9qe9b3uo0","visitorType":"new customer","visitorLifetimeValue":0};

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
