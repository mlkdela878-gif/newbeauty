	var updateData = {"visitorLoginState":"No","visitorId":"d3see2pd0clqai0v02k2kknih9","visitorSessionID":"d3see2pd0clqai0v02k2kknih9","visitorType":"new customer","visitorLifetimeValue":0};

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
