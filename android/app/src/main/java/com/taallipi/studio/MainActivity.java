package com.taallipi.studio;

import android.os.Bundle;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Route hardware / gesture Back presses to the web app first so Stage Mode,
        // Quick Guide, and secondary tabs close cleanly instead of exiting immediately.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (getBridge() != null && getBridge().getWebView() != null) {
                    getBridge().getWebView().evaluateJavascript(
                        "(function(){ return window.__taalLipiHandleBack ? String(window.__taalLipiHandleBack()) : 'false'; })()",
                        result -> {
                            boolean handled = result != null && result.contains("true");
                            if (!handled) {
                                moveTaskToBack(true);
                            }
                        }
                    );
                } else {
                    moveTaskToBack(true);
                }
            }
        });
    }
}
