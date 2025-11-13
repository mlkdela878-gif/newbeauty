	var updateData = {"visitorLoginState":"No","visitorId":"qvvf4jj3uu22uf8biqn3v9cumi","visitorSessionID":"qvvf4jj3uu22uf8biqn3v9cumi","visitorType":"new customer","visitorLifetimeValue":0};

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
