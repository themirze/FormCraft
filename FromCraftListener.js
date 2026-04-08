<script>
(function() {
    var origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.send = function(body) {
        var requestData = {};
        
        try {
            if (typeof body === 'string') {
                var params = new URLSearchParams(body);
                params.forEach(function(value, key) {
                    requestData[key] = value;
                });
            }
        } catch (e) {}

        this.addEventListener('load', function() {
            try {
                if (this.responseURL && this.responseURL.indexOf('admin-ajax.php') !== -1 && this.status === 200) {
                    if (requestData['action'] === 'formcraft3_form_submit') {
                        
                        var email = requestData['field11'];
                        var phone = requestData['field6[]'];
                        var name = requestData['field1[]'];

                        if (email || phone) {
                            window.dataLayer = window.dataLayer || [];
                            window.dataLayer.push({
                                'event': 'formsubmission',
                                'userEmail': email,
                                'userPhone': phone,
                                'userName': name,
                                'allFormFields': requestData
                            });
                        }
                    }
                }
            } catch (e) {}
        });
        origSend.apply(this, arguments);
    };
})();
</script>
