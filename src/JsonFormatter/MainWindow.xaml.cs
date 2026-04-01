using System;
using System.IO;
using System.Runtime.InteropServices;
using System.Windows;
using System.Windows.Interop;

namespace JsonFormatter;

public partial class MainWindow : Window
{
    public MainWindow()
    {
        InitializeComponent();
        Loaded += OnLoaded;
    }

    private async void OnLoaded(object sender, RoutedEventArgs e)
    {
        ApplyMicaBackdrop();
        await InitializeWebView();
    }

    private void ApplyMicaBackdrop()
    {
        var hwnd = new WindowInteropHelper(this).Handle;

        // Enable Mica on Windows 11
        int value = 2; // DWMSBT_MAINWINDOW (Mica)
        DwmSetWindowAttribute(hwnd, 38 /* DWMWA_SYSTEMBACKDROP_TYPE */, ref value, sizeof(int));

        // Extend dark mode to title bar
        int darkMode = 1;
        DwmSetWindowAttribute(hwnd, 20 /* DWMWA_USE_IMMERSIVE_DARK_MODE */, ref darkMode, sizeof(int));
    }

    private async System.Threading.Tasks.Task InitializeWebView()
    {
        await WebView.EnsureCoreWebView2Async();
        WebView.CoreWebView2.Settings.AreDefaultContextMenusEnabled = false;
        WebView.CoreWebView2.Settings.IsZoomControlEnabled = false;

        // In production, load from local files
        var webDistPath = Path.Combine(AppContext.BaseDirectory, "wwwroot", "index.html");
        if (File.Exists(webDistPath))
        {
            WebView.CoreWebView2.SetVirtualHostNameToFolderMapping(
                "jsonformatter.local",
                Path.Combine(AppContext.BaseDirectory, "wwwroot"),
                Microsoft.Web.WebView2.Core.CoreWebView2HostResourceAccessKind.Allow);
            WebView.CoreWebView2.Navigate("https://jsonformatter.local/index.html");
        }
        else
        {
            // Dev mode: load from Vite dev server
            WebView.CoreWebView2.Navigate("http://localhost:5173");
        }
    }

    [DllImport("dwmapi.dll")]
    private static extern int DwmSetWindowAttribute(IntPtr hwnd, int attribute, ref int value, int size);
}
