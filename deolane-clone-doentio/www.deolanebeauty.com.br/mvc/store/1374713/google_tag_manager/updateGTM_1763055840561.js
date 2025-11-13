	var updateData = {"visitorLoginState":"No","visitorId":"tdv2g9hu7p1uaa91rjmrnsh0se","visitorSessionID":"tdv2g9hu7p1uaa91rjmrnsh0se","visitorType":"new customer","visitorLifetimeValue":0};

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
