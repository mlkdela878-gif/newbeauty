	var updateData = {"visitorLoginState":"No","visitorId":"kcn5mkgff36heh35pgmmakdvrg","visitorSessionID":"kcn5mkgff36heh35pgmmakdvrg","visitorType":"new customer","visitorLifetimeValue":0};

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
