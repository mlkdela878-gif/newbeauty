	var updateData = {"visitorLoginState":"No","visitorId":"6bgljq50qqbrl6j58s28dgnot2","visitorSessionID":"6bgljq50qqbrl6j58s28dgnot2","visitorType":"new customer","visitorLifetimeValue":0};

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
