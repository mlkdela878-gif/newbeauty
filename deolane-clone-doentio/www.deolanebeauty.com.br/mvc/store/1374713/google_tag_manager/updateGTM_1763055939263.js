	var updateData = {"visitorLoginState":"No","visitorId":"q7oqaf148uphj3b6k2s2fkigf2","visitorSessionID":"q7oqaf148uphj3b6k2s2fkigf2","visitorType":"new customer","visitorLifetimeValue":0};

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
