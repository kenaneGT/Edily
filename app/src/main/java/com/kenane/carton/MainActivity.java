package com.kenane.carton;
import android.app.Activity;
import android.content.Intent;
import android.hardware.*;
import android.net.Uri;
import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.*;

public class MainActivity extends Activity implements SensorEventListener {
  private WebView web; private SensorManager sm; private float z; private long secousse;
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    setVolumeControlStream(android.media.AudioManager.STREAM_MUSIC);
    web = new WebView(this);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false);
    web.setWebViewClient(new WebViewClient() {
      @Override public void onPageFinished(WebView v, String url) {
        v.evaluateJavascript("var e=document.createElement('script');e.src='son.js';document.body.appendChild(e)", null);
      }
    });
    web.addJavascriptInterface(new Object() {
      @JavascriptInterface public void paysage(final boolean on) { runOnUiThread(() -> setRequestedOrientation(on ? 6 : 1)); }
      @JavascriptInterface public void quitter() { runOnUiThread(() -> finish()); }
      @JavascriptInterface public void whatsapp(final String texte) { runOnUiThread(() -> {
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://wa.me/237694367475?text=" + Uri.encode(texte)))); }
        catch (Exception e) { android.widget.Toast.makeText(MainActivity.this, "Écris au 694367475 sur WhatsApp", 1).show(); }
      }); }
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
    float x = e.values[0], y = e.values[1], w = e.values[2];
    long t = System.currentTimeMillis();
    if (x * x + y * y + w * w > 440 && t - secousse > 900) { secousse = t; web.evaluateJavascript("window.secouer&&secouer()", null); }
  }
  @Override public void onAccuracyChanged(Sensor s, int a) {}
  @Override public void onBackPressed() { web.evaluateJavascript("retour()", null); }
}
