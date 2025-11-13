	var updateData = {"visitorLoginState":"No","visitorId":"c2tv427nh5v1o6817becc56ptb","visitorSessionID":"c2tv427nh5v1o6817becc56ptb","visitorType":"new customer","visitorLifetimeValue":0};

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
