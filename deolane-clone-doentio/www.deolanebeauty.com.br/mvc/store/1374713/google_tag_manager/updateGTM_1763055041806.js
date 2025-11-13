	var updateData = {"visitorLoginState":"No","visitorId":"5g9ebs5g8auu14pc43l0g6g4n6","visitorSessionID":"5g9ebs5g8auu14pc43l0g6g4n6","visitorType":"new customer","visitorLifetimeValue":0};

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
