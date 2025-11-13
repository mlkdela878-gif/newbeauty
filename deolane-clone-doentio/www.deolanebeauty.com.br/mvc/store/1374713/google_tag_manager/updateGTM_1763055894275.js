	var updateData = {"visitorLoginState":"No","visitorId":"ga9v03fr8cl8tqh8lha6nunkc3","visitorSessionID":"ga9v03fr8cl8tqh8lha6nunkc3","visitorType":"new customer","visitorLifetimeValue":0};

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
