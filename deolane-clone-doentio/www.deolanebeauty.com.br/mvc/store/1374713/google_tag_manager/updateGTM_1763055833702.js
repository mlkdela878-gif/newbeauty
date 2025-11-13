	var updateData = {"visitorLoginState":"No","visitorId":"eq2blrnpk1rhok2gr8dukbun0b","visitorSessionID":"eq2blrnpk1rhok2gr8dukbun0b","visitorType":"new customer","visitorLifetimeValue":0};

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
