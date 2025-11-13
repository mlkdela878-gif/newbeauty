	var updateData = {"visitorLoginState":"No","visitorId":"nmpusfr0jkr2mivnk5m70soa3g","visitorSessionID":"nmpusfr0jkr2mivnk5m70soa3g","visitorType":"new customer","visitorLifetimeValue":0};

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
