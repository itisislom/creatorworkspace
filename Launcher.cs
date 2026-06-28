using System;
using System.Diagnostics;
using System.Windows.Forms;
using System.Drawing;
using System.IO;

namespace CreatorLauncher
{
    public class Program
    {
        private static Process batProcess;
        private static string appUrl = "http://localhost:3000";

        [STAThread]
        public static void Main()
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);

            try
            {
                string workDir = AppDomain.CurrentDomain.BaseDirectory;
                string exePath = Path.Combine(workDir, "creator-tools.exe");

                batProcess = new Process();
                batProcess.StartInfo.FileName = exePath;
                batProcess.StartInfo.WorkingDirectory = workDir;
                batProcess.StartInfo.CreateNoWindow = true;
                batProcess.StartInfo.UseShellExecute = false;
                batProcess.Start();

                // Ждем 2 секунды, чтобы сервер загрузился
                System.Threading.Thread.Sleep(2000);

                // Открываем браузер как приложение
                LaunchInAppMode();

                // Показываем окно управления сервером
                Form mainForm = new Form();
                mainForm.Text = "Creator Platform - Сервер";
                mainForm.Size = new Size(350, 160);
                mainForm.StartPosition = FormStartPosition.CenterScreen;
                mainForm.FormBorderStyle = FormBorderStyle.FixedSingle;
                mainForm.MaximizeBox = false;
                mainForm.BackColor = Color.White;

                Label label = new Label();
                label.Text = "🚀 Локальный сервер работает!\n\nИнтерфейс открыт в браузере.\nЧтобы остановить сервер, просто закройте это окно.";
                label.Font = new Font("Segoe UI", 10, FontStyle.Regular);
                label.Dock = DockStyle.Fill;
                label.TextAlign = ContentAlignment.MiddleCenter;
                mainForm.Controls.Add(label);

                // Когда пользователь нажимает крестик на этом окне — всё закрывается
                mainForm.FormClosing += (s, e) => {
                    Cleanup();
                };

                Application.Run(mainForm);
            }
            catch (Exception ex)
            {
                MessageBox.Show("Ошибка лончера: " + ex.Message);
                Cleanup();
            }
        }

        private static void LaunchInAppMode()
        {
            string[] browserPaths = {
                @"C:\Program Files\Google\Chrome\Application\chrome.exe",
                @"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
                @"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
            };

            string foundPath = "";
            foreach (string path in browserPaths) {
                if (File.Exists(path)) { foundPath = path; break; }
            }

            if (!string.IsNullOrEmpty(foundPath)) {
                Process.Start(foundPath, "--app=" + appUrl);
            } else {
                Process.Start(appUrl);
            }
        }

        private static void Cleanup()
        {
            if (batProcess != null && !batProcess.HasExited)
            {
                try {
                    Process kill = new Process();
                    kill.StartInfo.FileName = "taskkill";
                    kill.StartInfo.Arguments = "/F /T /PID " + batProcess.Id;
                    kill.StartInfo.CreateNoWindow = true;
                    kill.StartInfo.UseShellExecute = false;
                    kill.Start();
                    kill.WaitForExit();
                } catch { }
            }
            // Гарантированно выходим
            Environment.Exit(0);
        }
    }
}
