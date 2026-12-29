// Edit this file directly on GitHub (or in a text editor) to update your learning log,
// OR click "+ Log New Learning" on index.html and then "Export learning-log.js"
// to download an updated version of this file with all your entries included.
window.LEARNING_LOG = [
  {
    id: "log-2026-12-29-linux-handbook",
    date: "2026-12-29",
    title: "Added my Linux & Infrastructure Administration Handbook",
    category: "Linux Fundamentals",
    tags: ["linux", "handbook", "commands", "systemd", "nginx", "mysql", "troubleshooting"],
    notes: "Added my 24-module Linux revision handbook to this DevOps repo.\nTopics covered: filesystem, permissions, systemd, storage & LVM, apt/dnf, kernel patching, Qualys vulnerability remediation, Nginx reverse proxy, PHP-FPM, MySQL backup & upgrades, Tomcat, Node.js/PM2, networking & Netplan, TLS certificates, SELinux & firewalld, logging & cron, KVM/libvirt, server migrations, and troubleshooting playbooks.",
    commands: "hostnamectl\ncat /etc/os-release\nuname -r\ndf -hT\nss -lntup\nsystemctl --failed\njournalctl -p err -n 50 --no-pager",
    mistakeFix: "",
    mastered: false
  }
];
