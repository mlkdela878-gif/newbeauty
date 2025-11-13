	var updateData = {"visitorLoginState":"No","visitorId":"l79hqmn5ktu3mooma8fn2iqgdj","visitorSessionID":"l79hqmn5ktu3mooma8fn2iqgdj","visitorType":"new customer","visitorLifetimeValue":0};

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
