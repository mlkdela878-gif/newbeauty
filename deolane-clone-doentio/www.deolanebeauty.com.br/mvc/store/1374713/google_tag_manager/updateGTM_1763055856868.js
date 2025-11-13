	var updateData = {"visitorLoginState":"No","visitorId":"bo5tdvnehjac7ic7csruhc5b2k","visitorSessionID":"bo5tdvnehjac7ic7csruhc5b2k","visitorType":"new customer","visitorLifetimeValue":0};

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
