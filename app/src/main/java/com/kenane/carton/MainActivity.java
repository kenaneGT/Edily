package com.kenane.carton;
import android.app.Activity;
import android.hardware.*;
import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.*;

public class MainActivity extends Activity implements SensorEventListener {
  private WebView web; private SensorManager sm; private float z;
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    web = new WebView(this);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false);
    web.addJavascriptInterface(new Object() {
      @JavascriptInterface public void paysage(final boolean on) { runOnUiThread(() -> setRequestedOrientation(on ? 6 : 1)); }
      @JavascriptInterface public void quitter() { runOnUiThread(() -> finish()); }
    }, "Natif");
    web.loadUrl("file:///android_asset/index.html");
    setContentView(web);
    sm = (SensorManager) getSystemService(SENSOR_SERVICE);
  }
  @Override protected void onResume() { super.onResume(); web.onResume();
    sm.registerListener(this, sm.getDefaultSensor(Sensor.TYPE_ACCELEROMETER), SensorManager.SENSOR_DELAY_GAME); }
  @Override protected void onPause() { sm.unregisterListener(this); web.onPause(); super.onPause(); }
  @Override public void onSensorChanged(SensorEvent e) {
    z = 0.7f * z + 0.3f * e.values[2] / 9.81f;
    web.evaluateJavascript("window.pencher&&pencher(" + z + ")", null);
  }
  @Override public void onAccuracyChanged(Sensor s, int a) {}
  @Override public void onBackPressed() { web.evaluateJavascript("retour()", null); }
}
