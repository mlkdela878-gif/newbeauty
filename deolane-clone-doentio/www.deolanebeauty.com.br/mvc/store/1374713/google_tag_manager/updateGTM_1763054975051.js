	var updateData = {"visitorLoginState":"No","visitorId":"1cf5qn3vcqd4ad8gv2beonlels","visitorSessionID":"1cf5qn3vcqd4ad8gv2beonlels","visitorType":"new customer","visitorLifetimeValue":0};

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
