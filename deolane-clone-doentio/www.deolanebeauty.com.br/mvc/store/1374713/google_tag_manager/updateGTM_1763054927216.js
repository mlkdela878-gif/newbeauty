	var updateData = {"visitorLoginState":"No","visitorId":"i4nk7r269c8qm511i73gbmlqtj","visitorSessionID":"i4nk7r269c8qm511i73gbmlqtj","visitorType":"new customer","visitorLifetimeValue":0};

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
