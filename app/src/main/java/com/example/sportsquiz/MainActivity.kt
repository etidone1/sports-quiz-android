package com.agnesstudio.sportsquiz

import com.google.android.gms.ads.rewarded.RewardedAd
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback
import com.google.android.gms.ads.rewarded.RewardItem
import com.google.android.gms.ads.MobileAds
import com.google.android.gms.ads.AdRequest
import com.google.android.gms.ads.AdView

import com.google.android.gms.ads.interstitial.InterstitialAd
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback
import com.google.android.gms.ads.FullScreenContentCallback
import com.google.android.gms.ads.LoadAdError
import android.annotation.SuppressLint
import android.content.Intent
import android.media.MediaPlayer
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.appcompat.app.AppCompatActivity

// ===============================
// JS INTERFACE
// ===============================
class WebAppInterface(private val activity: MainActivity) {

    @JavascriptInterface
    fun share(text: String) {
        val intent = Intent(Intent.ACTION_SEND)
        intent.type = "text/plain"
        intent.putExtra(Intent.EXTRA_TEXT, text)

        activity.startActivity(Intent.createChooser(intent, "Share via"))
    }

    @JavascriptInterface
    fun pauseMusic() {
        activity.runOnUiThread {
            activity.pauseMusic()
        }
    }

    @JavascriptInterface
    fun resumeMusic() {
        activity.runOnUiThread {
            activity.resumeMusic()
        }
    }

    @JavascriptInterface
    fun showInterstitial() {
        activity.runOnUiThread {
            activity.showInterstitial()
        }
    }

    @JavascriptInterface
    fun showRewardedAd() {
        activity.runOnUiThread {
            activity.showRewardedAd()
        }
    }
}

// ===============================
// MAIN ACTIVITY
// ===============================
class MainActivity : AppCompatActivity() {

    private var mediaPlayer: MediaPlayer? = null
    private lateinit var webView: WebView
    private lateinit var adView: AdView
    private var interstitialAd: InterstitialAd? = null
    private var rewardedAd: RewardedAd? = null

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)


        // Initialize AdMob
        MobileAds.initialize(this) {}

        // ===============================
        // MUSIC SETUP
        // ===============================
        mediaPlayer = MediaPlayer.create(this, R.raw.background_music)
        mediaPlayer?.isLooping = true
        mediaPlayer?.setVolume(0.4f, 0.4f)

        // ===============================
        // WEBVIEW SETUP
        // ===============================
        setContentView(R.layout.activity_main)

        webView = findViewById(R.id.webView)

        adView = findViewById(R.id.adView)

        val adRequest = AdRequest.Builder().build()
        adView.loadAd(adRequest)


         // Load the interstitial
           loadInterstitial()

        // Load the rewarded ad
        loadRewardedAd()

        val settings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.mediaPlaybackRequiresUserGesture = false

        webView.addJavascriptInterface(
            WebAppInterface(this),
            "Android"
        )

        webView.webViewClient = object : WebViewClient() {

            override fun onPageFinished(
                view: WebView?,
                url: String?
            ) {
                super.onPageFinished(view, url)

                webView.evaluateJavascript(
                    "localStorage.getItem('musicOn');"
                ) { value ->

                    if (value?.contains("true") == true) {
                        resumeMusic()
                    }
                }
            }
        }

        webView.loadUrl("file:///android_asset/splash.html")
    }

    private fun loadInterstitial() {

        val adRequest = AdRequest.Builder().build()

        InterstitialAd.load(
            this,
            "ca-app-pub-3940256099942544/1033173712",
            adRequest,
            object : InterstitialAdLoadCallback() {

                override fun onAdLoaded(ad: InterstitialAd) {
                    interstitialAd = ad
                }

                override fun onAdFailedToLoad(error: LoadAdError) {
                    interstitialAd = null
                }
            }
        )
    }


    // 👇👇👇 PUT THE NEW FUNCTION HERE
    private fun loadRewardedAd() {

        val adRequest = AdRequest.Builder().build()

        RewardedAd.load(
            this,
            "ca-app-pub-3940256099942544/5224354917",
            adRequest,
            object : RewardedAdLoadCallback() {

                override fun onAdLoaded(ad: RewardedAd) {
                    rewardedAd = ad
                }

                override fun onAdFailedToLoad(error: LoadAdError) {
                    rewardedAd = null
                }

            }
        )
    }


    fun showInterstitial() {

        if (interstitialAd != null) {

            interstitialAd?.fullScreenContentCallback =
                object : FullScreenContentCallback() {

                    override fun onAdDismissedFullScreenContent() {

                        interstitialAd = null

                        // Load the next ad
                        loadInterstitial()

                        // Go to the end screen
                        webView.loadUrl("file:///android_asset/end.html")
                    }

                    override fun onAdFailedToShowFullScreenContent(adError: com.google.android.gms.ads.AdError) {

                        interstitialAd = null

                        loadInterstitial()

                        webView.loadUrl("file:///android_asset/end.html")
                    }
                }

            interstitialAd?.show(this)

        } else {

            // No ad available
            webView.loadUrl("file:///android_asset/end.html")

            loadInterstitial()
        }
    }

    fun showRewardedAd() {

        if (rewardedAd != null) {

            rewardedAd?.fullScreenContentCallback =
                object : FullScreenContentCallback() {

                    override fun onAdDismissedFullScreenContent() {

                        rewardedAd = null

                        // Load the next rewarded ad
                        loadRewardedAd()
                    }

                    override fun onAdFailedToShowFullScreenContent(
                        adError: com.google.android.gms.ads.AdError
                    ) {

                        rewardedAd = null

                        loadRewardedAd()

                        // If ad fails, still open the review page
                        webView.loadUrl("file:///android_asset/review.html")
                    }
                }

            rewardedAd?.show(this) { rewardItem: RewardItem ->

                // User earned the reward
                webView.loadUrl("file:///android_asset/review.html")

            }

        } else {

            // No rewarded ad available
            webView.loadUrl("file:///android_asset/review.html")

            loadRewardedAd()
        }
    }

    // ===============================
    // MUSIC CONTROL
    // ===============================
    fun pauseMusic() {
        mediaPlayer?.pause()
    }


    fun resumeMusic() {
        if (mediaPlayer == null) {
            mediaPlayer = MediaPlayer.create(this, R.raw.background_music)
            mediaPlayer?.isLooping = true
            mediaPlayer?.setVolume(0.4f, 0.4f)
        }

        if (mediaPlayer?.isPlaying == false) {
            mediaPlayer?.seekTo(0)
            mediaPlayer?.start()
        }
    }

    // ===============================
    // CLEAN UP
    // ===============================
    override fun onDestroy() {
        mediaPlayer?.stop()
        mediaPlayer?.release()
        mediaPlayer = null
        super.onDestroy()
    }
}
