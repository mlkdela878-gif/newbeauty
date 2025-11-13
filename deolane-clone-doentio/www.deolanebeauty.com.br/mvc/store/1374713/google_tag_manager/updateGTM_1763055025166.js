	var updateData = {"visitorLoginState":"No","visitorId":"6gntrqf05arl57ar8cglo1s4mp","visitorSessionID":"6gntrqf05arl57ar8cglo1s4mp","visitorType":"new customer","visitorLifetimeValue":0};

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
