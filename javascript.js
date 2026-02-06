  function saveCodeToStorage() {
            localStorage.setItem('codePlayer_html', $("#htmlpanel").val());
            localStorage.setItem('codePlayer_css', $("#csspanel").val());
            localStorage.setItem('codePlayer_js', $("#jspanel").val());
            localStorage.setItem('codePlayer_buttons', JSON.stringify({
                html: $("#html").hasClass("active"),
                css: $("#css").hasClass("active"),
                js: $("#js").hasClass("active"),
                output: $("#output").hasClass("active")
            }));
        }
        
        // Function to load code from localStorage
        function loadCodeFromStorage() {
            // Load HTML code
            var savedHTML = localStorage.getItem('codePlayer_html');
            if (savedHTML !== null) {
                $("#htmlpanel").val(savedHTML);
            }
            
            // Load CSS code
            var savedCSS = localStorage.getItem('codePlayer_css');
            if (savedCSS !== null) {
                $("#csspanel").val(savedCSS);
            }
            
            // Load JavaScript code
            var savedJS = localStorage.getItem('codePlayer_js');
            if (savedJS !== null) {
                $("#jspanel").val(savedJS);
            }
            
            // Load button states
            var savedButtons = localStorage.getItem('codePlayer_buttons');
            if (savedButtons !== null) {
                var buttons = JSON.parse(savedButtons);
                
                // Restore button states
                if (buttons.html) {
                    $("#html").addClass("active");
                    $("#htmlpanel").removeClass("hidden");
                } else {
                    $("#html").removeClass("active");
                    $("#htmlpanel").addClass("hidden");
                }
                
                if (buttons.css) {
                    $("#css").addClass("active");
                    $("#csspanel").removeClass("hidden");
                } else {
                    $("#css").removeClass("active");
                    $("#csspanel").addClass("hidden");
                }
                
                if (buttons.js) {
                    $("#js").addClass("active");
                    $("#jspanel").removeClass("hidden");
                } else {
                    $("#js").removeClass("active");
                    $("#jspanel").addClass("hidden");
                }
                
                if (buttons.output) {
                    $("#output").addClass("active");
                    $("#outputpanel").removeClass("hidden");
                } else {
                    $("#output").removeClass("active");
                    $("#outputpanel").addClass("hidden");
                }
                
                // Recalculate panel widths based on active panels
                var numberOfActiveButtons = 4 - $(".hidden").length;
                $(".panel").width($(window).width()/numberOfActiveButtons - 10);
            }
        }
        function updateOutput(){
                      var iframe = $("iframe").contents();
iframe.find("head").html("<style type='text/css'>" + $("#csspanel").val() + "</style>");
iframe.find("body").html($("#htmlpanel").val());
document.getElementById("outputpanel").contentWindow.eval($("#jspanel").val());
        }
       
         $(document).ready(function() {
            // Load saved code when page loads
            loadCodeFromStorage();
            
            $(".button").hover(function(){
                $(this).addClass("highlightedbutton");
            }, function(){
                $(this).removeClass("highlightedbutton");
            });
            
            $(".button").click(function(){
                $(this).toggleClass("active");
                $(this).removeClass("highlightedbutton");
                var panelId = $(this).attr("id") + "panel";
                $("#" + panelId).toggleClass("hidden");
                numberOfActiveButtons = 4-$(".hidden").length;
                $(".panel").width($(window).width()/numberOfActiveButtons - 10);
                
                // Save button states after toggle
                saveCodeToStorage();
            });
            
            $(".panel").height($(window).height() - $("#header").height()-15);
            $(".panel").width($(window).width()/2 - 10);
            updateOutput();
            
            $("textarea").on('change keyup paste input', function() {
                updateOutput();
                // Save code whenever it changes
                saveCodeToStorage();
            });
            // Save code when the user is about to leave the page
            $(window).on('beforeunload', function() {
                saveCodeToStorage();
            });
        });