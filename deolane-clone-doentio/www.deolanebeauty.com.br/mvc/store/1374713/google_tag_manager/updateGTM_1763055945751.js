	var updateData = {"visitorLoginState":"No","visitorId":"ecn7hp1urfd8k1iffavqt8djj2","visitorSessionID":"ecn7hp1urfd8k1iffavqt8djj2","visitorType":"new customer","visitorLifetimeValue":0};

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
