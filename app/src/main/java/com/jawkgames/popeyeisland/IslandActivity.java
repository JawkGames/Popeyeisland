package com.jawkgames.popeyeisland;
import android.app.Activity;
import android.os.Bundle;
import android.view.*;
import android.webkit.*;
import androidx.webkit.WebViewAssetLoader;
public class IslandActivity extends Activity {
 private WebView web;
 private void immerse(){getWindow().getDecorView().setSystemUiVisibility(5894);}
 @Override public void onWindowFocusChanged(boolean focused){super.onWindowFocusChanged(focused);if(focused)immerse();}
 @Override public void onCreate(Bundle saved){super.onCreate(saved);immerse();
 if(android.os.Build.VERSION.SDK_INT>=28){WindowManager.LayoutParams p=getWindow().getAttributes();p.layoutInDisplayCutoutMode=1;getWindow().setAttributes(p);}
 web=new WebView(this);setContentView(web);web.getSettings().setJavaScriptEnabled(true);web.getSettings().setDomStorageEnabled(true);web.getSettings().setUserAgentString(web.getSettings().getUserAgentString()+" PopeyeIslandAndroid");
 WebViewAssetLoader loader=new WebViewAssetLoader.Builder().addPathHandler("/assets/",new WebViewAssetLoader.AssetsPathHandler(this)).build();
 web.setWebViewClient(new WebViewClient(){@Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){return loader.shouldInterceptRequest(r.getUrl());}});
 web.loadUrl("https://appassets.androidplatform.net/assets/index.html");}
 @Override protected void onPause(){web.evaluateJavascript("if(mode==='run')pauseMenu()",null);web.onPause();super.onPause();}
 @Override protected void onResume(){super.onResume();web.onResume();}
}