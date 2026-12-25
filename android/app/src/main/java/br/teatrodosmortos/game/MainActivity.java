package br.teatrodosmortos.game;

import android.os.Bundle;
import android.view.View;

import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        hideBars();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideBars();
    }

    // Só esconde as barras do sistema (aparecem por instantes ao deslizar da borda).
    // Não mexe no layout da janela, para não interferir no WebView/WebGL.
    private void hideBars() {
        try {
            final View decor = getWindow().getDecorView();
            decor.post(() -> {
                WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), decor);
                if (c == null) return;
                c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                c.hide(WindowInsetsCompat.Type.systemBars());
            });
        } catch (Throwable ignored) { }
    }
}
