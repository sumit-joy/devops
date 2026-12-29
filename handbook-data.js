window.HANDBOOK_DATA = {
  "meta": {
    "title": "Linux & Infrastructure Administration",
    "subtitle": "Personal Revision Handbook — Linux Journey & DevOps Learning Hub",
    "pdf": "handbook/linux-infrastructure-handbook.pdf",
    "chaptersCount": 24
  },
  "intro": [
    {
      "type": "p",
      "text": "LINUX & INFRASTRUCTURE ADMINISTRATION PERSONAL REVISION HANDBOOK Detailed practical notes in simple English Commands  Configuration  Security  Troubleshooting  Production practices Prepared for revision through 1 December 2026 This handbook is built from the available conversation history and remembered technical topics. It is not a literal transcript of every past chat. User-specific hostnames, versions and incidents are included as learning examples; verify current vendor versions before applying changes. A practical field guide for Linux, web, database, application and infrastructure operations"
    },
    {
      "type": "subheading",
      "text": "How to use this handbook"
    },
    {
      "type": "p",
      "text": "Use this as a working reference, not as a list of commands to paste blindly. First understand the purpose of a command, then run its read-only checks, take a backup, make one controlled change, and verify the result."
    },
    {
      "type": "list",
      "items": [
        "Learn: Read the concept and understand what the service does.",
        "Prepare: Confirm host, OS, version, disk space, dependencies and maintenance window.",
        "Protect: Back up configuration and data before changing them.",
        "Change: Make the smallest possible change and keep a rollback path.",
        "Verify: Check service state, listening ports, logs, application response and vulnerability scanner results."
      ]
    },
    {
      "type": "p",
      "text": "Important: Commands that remove packages, format disks, change database data directories, delete kernels, alter network configuration or restart production services can cause outages or data loss. Treat examples marked as high risk with extra care."
    }
  ],
  "chapters": [
    {
      "num": 1,
      "title": "Linux fundamentals and filesystem",
      "blocks": [
        {
          "type": "p",
          "text": "Linux is an operating system built around the Linux kernel. A Linux server normally includes the kernel, system libraries, command-line tools, package manager, service manager and installed applications."
        },
        {
          "type": "subheading",
          "text": "The filesystem hierarchy"
        },
        {
          "type": "table",
          "header": [
            "Path",
            "Purpose"
          ],
          "rows": [
            [
              "/",
              "Top of the filesystem tree"
            ],
            [
              "/etc",
              "System-wide configuration files"
            ],
            [
              "/var",
              "Frequently changing data: logs, spool, cache, application state"
            ],
            [
              "/var/log",
              "System and application logs"
            ],
            [
              "/home",
              "Regular users' home directories"
            ],
            [
              "/root",
              "Root user's home directory"
            ],
            [
              "/usr",
              "Installed programs, libraries and shared read-only data"
            ],
            [
              "/opt",
              "Optional or third-party application installations"
            ],
            [
              "/tmp",
              "Temporary files; often cleaned automatically"
            ],
            [
              "/boot",
              "Kernel and bootloader-related files"
            ],
            [
              "/dev",
              "Device nodes"
            ],
            [
              "/proc and /sys",
              "Virtual filesystems exposing kernel and hardware information"
            ],
            [
              "/run",
              "Runtime state, PID files and sockets"
            ],
            [
              "/mnt and /media",
              "Common mount points"
            ]
          ]
        },
        {
          "type": "subheading",
          "text": "Absolute and relative paths"
        },
        {
          "type": "p",
          "text": "An absolute path starts at /, such as /etc/nginx/nginx.conf. A relative path starts from the current directory. Use pwd to see the current directory and cd to change it."
        },
        {
          "type": "code",
          "text": "pwd\ncd /etc/nginx\ncd ..\ncd ~\nls -lah"
        },
        {
          "type": "subheading",
          "text": "Linux is case-sensitive"
        },
        {
          "type": "p",
          "text": "File names such as Config.conf and config.conf are different. Linux permissions also distinguish the owner, group and everyone else."
        },
        {
          "type": "subheading",
          "text": "Useful system identity checks"
        },
        {
          "type": "code",
          "text": "hostnamectl\nhostname -f\ncat /etc/os-release\nuname -a\nuname -r\nuptime\nwhoami\nid"
        },
        {
          "type": "p",
          "text": "The kernel version from uname -r is not the same thing as the distribution release. For example, Ubuntu 24.04 may run a 6.8-series kernel, while Rocky Linux 10 uses a different kernel stream."
        }
      ]
    },
    {
      "num": 2,
      "title": "Essential command-line toolkit",
      "blocks": [
        {
          "type": "subheading",
          "text": "Navigation and file handling"
        },
        {
          "type": "code",
          "text": "pwd\nls -lah\ncd /path\nmkdir -p /opt/example\ncp -a source destination\nmv oldname newname\nrm -i filename\nfind /var/log -type f -name '*.log'\ndu -sh /var/log\ndf -hT"
        },
        {
          "type": "p",
          "text": "Use cp -a to preserve permissions, ownership, timestamps and symlinks when making configuration backups. Be especially careful with rm -rf; verify the path before executing it."
        },
        {
          "type": "subheading",
          "text": "Read and search text"
        },
        {
          "type": "code",
          "text": "cat /etc/os-release\nless /var/log/syslog\nhead -n 30 file.txt\ntail -n 100 /var/log/nginx/error.log\ntail -f /var/log/syslog\ngrep -n 'error' /var/log/syslog\ngrep -Rni 'listen' /etc/nginx/\nawk '{print $1}' file.txt\nsed -n '1,80p' file.txt"
        },
        {
          "type": "subheading",
          "text": "Pipes and redirection"
        },
        {
          "type": "code",
          "text": "command > output.txt       # overwrite output file\ncommand >> output.txt      # append output\ncommand 2>&1               # send stderr to stdout\ncommand | grep -i error    # filter command output\nsudo command               # run one command with privilege"
        },
        {
          "type": "p",
          "text": "A single > truncates the destination. For example, > /var/log/syslog empties that file immediately. Do not use it unless truncation is intended and approved."
        },
        {
          "type": "subheading",
          "text": "Archives and compression"
        },
        {
          "type": "code",
          "text": "tar -czf backup.tar.gz /etc/nginx\ntar -tzf backup.tar.gz\ntar -xzf backup.tar.gz -C /restore/path\ngzip file.log\ngunzip file.log.gz\nzip -r archive.zip directory/"
        },
        {
          "type": "p",
          "text": "For a backup archive, check that it exists, inspect its contents with tar -tzf, and ideally test extraction in a safe location."
        }
      ]
    },
    {
      "num": 3,
      "title": "Users, groups, permissions and sudo",
      "blocks": [
        {
          "type": "p",
          "text": "Linux permissions control who can read, write or execute a file. The three permission classes are owner, group and others."
        },
        {
          "type": "table",
          "header": [
            "Permission",
            "Numeric value",
            "Meaning"
          ],
          "rows": [
            [
              "r",
              "4",
              "Read file / list directory names"
            ],
            [
              "w",
              "2",
              "Modify file / create or delete directory entries"
            ],
            [
              "x",
              "1",
              "Execute file / traverse directory"
            ]
          ]
        },
        {
          "type": "code",
          "text": "ls -l /etc/passwd\nid username\ngetent passwd username\ngetent group groupname\nuseradd -m appuser\npasswd appuser\nusermod -aG wheel appuser     # Rocky/RHEL family\nusermod -aG sudo appuser      # Ubuntu/Debian family\nchmod 640 config.conf\nchown appuser:appgroup config.conf"
        },
        {
          "type": "p",
          "text": "The -a option in usermod -aG is important: without it, supplementary groups may be replaced rather than appended."
        },
        {
          "type": "subheading",
          "text": "Permission examples"
        },
        {
          "type": "code",
          "text": "chmod 755 script.sh     # owner rwx, group rx, others rx\nchmod 640 secret.conf   # owner rw, group r, others none\nchmod 600 private.key   # owner only\nchown -R app:app /opt/myapp"
        },
        {
          "type": "p",
          "text": "Avoid recursive chown or chmod on broad system paths such as /, /etc or /usr. Incorrect permissions can break the operating system or expose secrets."
        },
        {
          "type": "subheading",
          "text": "sudo and privilege"
        },
        {
          "type": "p",
          "text": "Use sudo for administrative commands and keep root access limited. Check sudo policy with visudo; never edit /etc/sudoers with an ordinary text editor because syntax mistakes can lock out administration."
        }
      ]
    },
    {
      "num": 4,
      "title": "Processes, systemd and logs",
      "blocks": [
        {
          "type": "subheading",
          "text": "Process checks"
        },
        {
          "type": "code",
          "text": "ps aux\nps -ef | grep nginx\ntop\nhtop                    # if installed\npgrep -a nginx\npidof nginx\nkill -TERM <PID>\nkill -KILL <PID>         # last resort"
        },
        {
          "type": "p",
          "text": "SIGTERM asks a process to exit cleanly. SIGKILL stops it immediately and does not allow cleanup. Prefer service management commands over killing service processes manually."
        },
        {
          "type": "subheading",
          "text": "systemd service management"
        },
        {
          "type": "code",
          "text": "systemctl status nginx\nsystemctl start nginx\nsystemctl stop nginx\nsystemctl restart nginx\nsystemctl reload nginx\nsystemctl enable nginx\nsystemctl disable nginx\nsystemctl is-active nginx\nsystemctl is-enabled nginx"
        },
        {
          "type": "p",
          "text": "restart stops and starts a service. reload asks the service to re-read configuration, if supported. Always test configuration before reload or restart."
        },
        {
          "type": "subheading",
          "text": "Logs with journalctl"
        },
        {
          "type": "code",
          "text": "journalctl -u nginx -n 100 --no-pager\njournalctl -u php-fpm --since '1 hour ago'\njournalctl -xe\njournalctl -b\njournalctl -p err"
        },
        {
          "type": "subheading",
          "text": "Ports and listeners"
        },
        {
          "type": "code",
          "text": "ss -lntup\nss -lntp | grep ':9000'\nlsof -i :3306\nfuser -v 8080/tcp"
        },
        {
          "type": "p",
          "text": "A process listening on 127.0.0.1 is reachable only from the local host. A process listening on 0.0.0.0 generally accepts connections on all IPv4 interfaces, subject to firewall rules."
        }
      ]
    },
    {
      "num": 5,
      "title": "Storage, filesystems and disk troubleshooting",
      "blocks": [
        {
          "type": "subheading",
          "text": "Inspect disks and mounts"
        },
        {
          "type": "code",
          "text": "lsblk -f\nblkid\ndf -hT\ndf -ih\nfindmnt\nmount | column -t\nfdisk -l\npvs; vgs; lvs"
        },
        {
          "type": "p",
          "text": "df -h reports filesystem capacity. df -i reports inode usage. A filesystem can run out of inodes even when free space remains."
        },
        {
          "type": "subheading",
          "text": "Find large files and directories"
        },
        {
          "type": "code",
          "text": "du -xhd1 /var 2>/dev/null | sort -h\ndu -sh /var/log/* 2>/dev/null | sort -h\nfind /var -type f -size +500M -ls"
        },
        {
          "type": "subheading",
          "text": "Filesystem check (fsck)"
        },
        {
          "type": "p",
          "text": "fsck checks and repairs supported filesystems. It should normally be run on an unmounted filesystem, often from rescue mode or during boot. Do not run repair operations against a mounted, active root filesystem."
        },
        {
          "type": "code",
          "text": "lsblk -f\n# Identify the exact filesystem device first.\n# Example only, when /dev/sdb1 is unmounted:\nfsck -f /dev/sdb1"
        },
        {
          "type": "p",
          "text": "Never guess a device name. Confirm the device, filesystem type, mount point, backups and maintenance window. A wrong fsck target can cause data loss."
        },
        {
          "type": "subheading",
          "text": "LVM overview"
        },
        {
          "type": "p",
          "text": "LVM groups physical volumes (PV) into a volume group (VG), then creates logical volumes (LV). It provides flexible volume allocation, but filesystem growth commands depend on the filesystem type."
        },
        {
          "type": "code",
          "text": "pvs\nvgs\nlvs\nlvdisplay\n# Example: grow an LV only after confirming free VG space.\nlvextend -L +10G /dev/vgname/lvname\n# XFS example after LV growth:\nxfs_growfs /mountpoint\n# ext4 example after LV growth:\nresize2fs /dev/vgname/lvname"
        }
      ]
    },
    {
      "num": 6,
      "title": "Ubuntu, Rocky Linux and package management",
      "blocks": [
        {
          "type": "table",
          "header": [
            "Task",
            "Ubuntu / Debian",
            "Rocky / RHEL family"
          ],
          "rows": [
            [
              "Refresh metadata",
              "apt update",
              "dnf makecache"
            ],
            [
              "Upgrade packages",
              "apt upgrade",
              "dnf upgrade"
            ],
            [
              "Install",
              "apt install pkg",
              "dnf install pkg"
            ],
            [
              "Remove",
              "apt remove pkg",
              "dnf remove pkg"
            ],
            [
              "Search",
              "apt search pkg",
              "dnf search pkg"
            ],
            [
              "Package owner",
              "dpkg -S /path",
              "rpm -qf /path"
            ],
            [
              "Package details",
              "dpkg -l pkg",
              "rpm -qi pkg"
            ],
            [
              "Repo list",
              "apt-cache policy",
              "dnf repolist -v"
            ]
          ]
        },
        {
          "type": "subheading",
          "text": "Ubuntu package workflow"
        },
        {
          "type": "code",
          "text": "apt update\napt list --upgradable\napt-cache policy nginx\napt install nginx\napt-mark showhold\ndpkg -l | grep nginx\ndpkg -S /usr/sbin/nginx"
        },
        {
          "type": "subheading",
          "text": "Rocky package workflow"
        },
        {
          "type": "code",
          "text": "dnf repolist --enabled\ndnf list --showduplicates nginx\ndnf info nginx\ndnf install nginx\ndnf upgrade nginx\nrpm -qa | sort\nrpm -q nginx\nrpm -V nginx"
        },
        {
          "type": "subheading",
          "text": "Repositories and version selection"
        },
        {
          "type": "p",
          "text": "The configured repository determines which versions are available. A package may have an installed version, a candidate version and versions in other repositories. Use apt-cache policy or dnf --showduplicates to understand the source before upgrading."
        },
        {
          "type": "code",
          "text": "apt-cache policy nginx\n# Rocky example:\ndnf --showduplicates list nginx\n# Inspect repo configuration:\ngrep -RniE '^(baseurl|mirrorlist|enabled|name)=' /etc/yum.repos.d/"
        },
        {
          "type": "p",
          "text": "Do not mix packages from incompatible major OS releases. A Rocky 10 host should not casually install EL9 RPMs. Check architecture, OS major version, dependencies, vendor support and repository signing."
        }
      ]
    },
    {
      "num": 7,
      "title": "Kernel, boot process and patch management",
      "blocks": [
        {
          "type": "p",
          "text": "The kernel manages CPU scheduling, memory, devices, networking and system calls. Distribution kernel packages may include the kernel image, core modules and extra modules."
        },
        {
          "type": "subheading",
          "text": "Check running and installed kernels"
        },
        {
          "type": "code",
          "text": "uname -r\nrpm -qa 'kernel*' | sort -V       # Rocky/RHEL\ndpkg -l 'linux-image*'             # Ubuntu\napt list --installed 'linux-image*'\ngrubby --default-kernel             # Rocky/RHEL where available\ngrep -E 'menuentry |submenu ' /boot/grub/grub.cfg"
        },
        {
          "type": "subheading",
          "text": "Safe patching sequence"
        },
        {
          "type": "list",
          "items": [
            "Confirm maintenance window, application owner approval and rollback method.",
            "Check current OS, kernel, disk space, package repositories and held packages.",
            "Review pending updates and relevant security advisories.",
            "Back up critical configuration and confirm application/database backups.",
            "Apply updates using the distribution package manager.",
            "Reboot only when required and approved.",
            "Verify the running kernel, service state, application health and monitoring.",
            "Check vulnerability scanner results after its next successful assessment."
          ]
        },
        {
          "type": "code",
          "text": "apt update && apt list --upgradable\n# Rocky:\ndnf check-update\n# After approved patching:\nsystemctl --failed\nuname -r\njournalctl -b -p err --no-pager"
        },
        {
          "type": "subheading",
          "text": "Kernel cleanup"
        },
        {
          "type": "p",
          "text": "Keep the running kernel and at least one known-good fallback kernel. Remove old kernels only after confirming the system booted successfully on the new kernel and the bootloader configuration is healthy. Use distro-supported cleanup tools and never delete files from /boot manually."
        },
        {
          "type": "subheading",
          "text": "Boot troubleshooting"
        },
        {
          "type": "code",
          "text": "systemctl status\nsystemctl --failed\njournalctl -b -p err\nls -lh /boot\nfindmnt /\ncat /etc/fstab\n# Ubuntu network config permissions should be restrictive:\nls -l /etc/netplan/"
        },
        {
          "type": "p",
          "text": "A common Netplan warning is caused by configuration files being readable or writable by too many users. Review the file owner and permissions, then validate the YAML before applying it."
        }
      ]
    },
    {
      "num": 8,
      "title": "Vulnerability management and Qualys",
      "blocks": [
        {
          "type": "p",
          "text": "A vulnerability finding is a report that a software component or configuration may be affected by a known security issue. A CVE identifies a publicly catalogued vulnerability. A scanner QID is a scanner-specific detection identifier."
        },
        {
          "type": "subheading",
          "text": "A reliable remediation workflow"
        },
        {
          "type": "list",
          "items": [
            "Read the finding: affected package, detected version, fixed version, evidence, QID/CVE and detection timestamp.",
            "Confirm which software is actually running and which package or binary the scanner detected.",
            "Check the vendor's security advisory and supported fixed package.",
            "Plan the change and backup. Update or replace the vulnerable component.",
            "Restart the relevant service or reboot if required.",
            "Verify the running binary/package version and application function.",
            "Request or wait for a fresh scan; confirm the finding is closed."
          ]
        },
        {
          "type": "subheading",
          "text": "Why a finding may remain after patching"
        },
        {
          "type": "list",
          "items": [
            "The service is still running an old process or deleted binary.",
            "A second installation exists under /opt, /usr/local or an application directory.",
            "The scanner has not rescanned since remediation.",
            "The package was upgraded but the vulnerable application bundle remains.",
            "A dependency is bundled inside a JAR, WAR, Node module or application archive.",
            "The installed version is fixed according to the vendor, but the scanner signature needs updated validation."
          ]
        },
        {
          "type": "subheading",
          "text": "Useful evidence commands"
        },
        {
          "type": "code",
          "text": "which nginx; nginx -v\nwhich php; php -v\nphp-fpm -v\njava -version\nnode -v; npm -v\nrpm -qa | grep -Ei 'nginx|php|java|mysql'\ndpkg -l | grep -Ei 'nginx|php|openjdk|mysql'\nps -ef | grep -E '[n]ginx|[p]hp-fpm|[j]ava'"
        },
        {
          "type": "p",
          "text": "Do not claim a vulnerability is fixed only because a version command shows a newer number. Confirm the exact component, vendor fixed build, running process, package source and fresh scanner result. Backported vendor fixes may also make a package secure without changing to an upstream-looking version."
        }
      ]
    },
    {
      "num": 9,
      "title": "Nginx and reverse proxy administration",
      "blocks": [
        {
          "type": "p",
          "text": "Nginx is a web server and reverse proxy. It can serve static files, terminate TLS and forward requests to application servers such as PHP-FPM or Tomcat."
        },
        {
          "type": "subheading",
          "text": "Important files"
        },
        {
          "type": "table",
          "header": [
            "Path",
            "Typical role"
          ],
          "rows": [
            [
              "/etc/nginx/nginx.conf",
              "Main configuration"
            ],
            [
              "/etc/nginx/conf.d/",
              "Included virtual host and application configuration"
            ],
            [
              "/var/log/nginx/access.log",
              "HTTP access log"
            ],
            [
              "/var/log/nginx/error.log",
              "Errors and upstream problems"
            ],
            [
              "/usr/sbin/nginx",
              "Common package binary path"
            ],
            [
              "/run/nginx.pid",
              "Runtime PID file; location varies"
            ]
          ]
        },
        {
          "type": "subheading",
          "text": "Basic checks"
        },
        {
          "type": "code",
          "text": "nginx -v\nnginx -V\nnginx -t\nsystemctl status nginx\nss -lntp | grep nginx\ncurl -I http://127.0.0.1/"
        },
        {
          "type": "subheading",
          "text": "Virtual host example"
        },
        {
          "type": "code",
          "text": "server {\nlisten 80;\nserver_name example.internal;\nroot /var/www/example;\nindex index.php index.html;\nlocation / {\ntry_files $uri $uri/ =404;\n}\nlocation ~ \\.php$ {\ninclude fastcgi_params;\nfastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;\nfastcgi_pass 127.0.0.1:9000;\n}\n}"
        },
        {
          "type": "p",
          "text": "Use nginx -t before reload. The test catches syntax errors and many configuration problems, but it does not guarantee the application works."
        },
        {
          "type": "subheading",
          "text": "Reverse proxy example"
        },
        {
          "type": "code",
          "text": "location /app/ {\nproxy_pass http://127.0.0.1:8080/;\nproxy_set_header Host $host;\nproxy_set_header X-Real-IP $remote_addr;\nproxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\nproxy_set_header X-Forwarded-Proto $scheme;\n}"
        },
        {
          "type": "subheading",
          "text": "Common Nginx issues"
        },
        {
          "type": "list",
          "items": [
            "Unknown upstream: verify upstream block name, spelling, included files and DNS resolution.",
            "502 Bad Gateway: check application process, port, socket permissions and SELinux.",
            "403 Forbidden: check file permissions, directory traversal permissions and SELinux labels.",
            "PID permission denied: check the configured PID path, directory ownership, systemd overrides and runtime directory.",
            "Old deleted binary: identify the process executable and restart safely after confirming the replacement binary."
          ]
        },
        {
          "type": "p",
          "text": "Historical learning example: an Ubuntu host had Nginx 1.30.6 installed while a 1.30.7 repository candidate was available. The configuration test was blocked by an unresolved upstream name in an included file. Fix configuration validation before attempting a production upgrade."
        }
      ]
    },
    {
      "num": 10,
      "title": "PHP and PHP-FPM administration",
      "blocks": [
        {
          "type": "p",
          "text": "PHP-FPM is the FastCGI Process Manager. Nginx forwards PHP requests to PHP-FPM, commonly over a Unix socket or TCP address such as 127.0.0.1:9000."
        },
        {
          "type": "subheading",
          "text": "Version and module checks"
        },
        {
          "type": "code",
          "text": "php -v\nphp --ini\nphp -m\nphp-fpm -v\nsystemctl status php-fpm\nss -lntp | grep ':9000'\nps -ef | grep '[p]hp-fpm'"
        },
        {
          "type": "subheading",
          "text": "FPM pool settings"
        },
        {
          "type": "p",
          "text": "The pool configuration controls the service user, group, listening address, process manager and worker limits. A TCP listener such as 127.0.0.1:9000 is local-only. A Unix socket requires matching permissions between Nginx and PHP-FPM."
        },
        {
          "type": "code",
          "text": "[www]\nuser = www-data\ngroup = www-data\nlisten = 127.0.0.1:9000\npm = dynamic\npm.max_children = 30\npm.start_servers = 4\npm.min_spare_servers = 2\npm.max_spare_servers = 8"
        },
        {
          "type": "p",
          "text": "The user and group names differ by distribution and local design. Ubuntu commonly uses www-data; Rocky/RHEL packages may use nginx or apache depending on the stack."
        },
        {
          "type": "subheading",
          "text": "Upgrade preparation"
        },
        {
          "type": "list",
          "items": [
            "Inventory PHP CLI and FPM versions separately.",
            "Check enabled extensions and application compatibility.",
            "Back up pool files, php.ini, extension configuration and application settings.",
            "Confirm repositories and package origin; do not mix incompatible repositories.",
            "Install required extensions for the target version.",
            "Run php -v, php -m, php-fpm -v, systemctl status and application tests."
          ]
        },
        {
          "type": "subheading",
          "text": "Extensions and PECL"
        },
        {
          "type": "p",
          "text": "Some modules are packaged by the distribution; others may be installed through PECL. After installing an extension, confirm it is enabled for the correct PHP version and loaded by both CLI and FPM where needed."
        },
        {
          "type": "code",
          "text": "php -m | sort\nphp --ri memcached\nphp --ri memcache\nphp --ri openswoole\nphp --ri ssh2"
        },
        {
          "type": "p",
          "text": "A CLI module check does not always prove that PHP-FPM loaded the same module. Use a controlled application health check or a temporary phpinfo page protected from public access, then remove it."
        }
      ]
    },
    {
      "num": 11,
      "title": "MySQL administration, backup and version changes",
      "blocks": [
        {
          "type": "p",
          "text": "MySQL stores structured data in databases and tables. A database upgrade or downgrade is a high-risk change because the server binary, data dictionary, redo/undo logs and on-disk format must be compatible."
        },
        {
          "type": "subheading",
          "text": "Basic checks"
        },
        {
          "type": "code",
          "text": "mysql --version\nmysql -uroot -p -e 'SELECT VERSION();'\nsystemctl status mysqld\nss -lntp | grep ':3306'\nps -ef | grep '[m]ysqld'\nls -ld /var/lib/mysql /db/data /mysql/data 2>/dev/null"
        },
        {
          "type": "subheading",
          "text": "Backup principles"
        },
        {
          "type": "list",
          "items": [
            "Identify the real datadir from the running server configuration and SQL variables.",
            "Choose a backup method appropriate to database size and workload.",
            "For logical backup, use a consistent dump method and include routines, triggers and events as required.",
            "For physical backup, use a supported tool and follow its consistency procedure.",
            "Store backup away from the source filesystem where possible.",
            "Test restore. A backup that has never been restored is not fully proven."
          ]
        },
        {
          "type": "code",
          "text": "mysqldump --single-transaction --routines --triggers --events \\\n-u backupuser -p --all-databases > all-databases.sql"
        },
        {
          "type": "code",
          "text": "# Verify file size and inspect the beginning/end:\nls -lh all-databases.sql\nhead -n 5 all-databases.sql\ntail -n 5 all-databases.sql"
        },
        {
          "type": "p",
          "text": "For very large databases, a full logical dump can take a long time and may need a different backup design. Confirm privileges, consistency requirements and disk space."
        },
        {
          "type": "subheading",
          "text": "Version change workflow"
        },
        {
          "type": "list",
          "items": [
            "Record server version, repository, package list, datadir, configuration and plugins.",
            "Confirm official upgrade path and supported OS/repository combination.",
            "Take and verify a restorable backup.",
            "Stop the service cleanly only during the approved change window.",
            "Install the target version using supported packages and documented upgrade procedure.",
            "Start MySQL and inspect error logs before application testing.",
            "Verify SQL version, databases, users, replication and application connectivity."
          ]
        },
        {
          "type": "subheading",
          "text": "Why downgrade is dangerous"
        },
        {
          "type": "p",
          "text": "MySQL may refuse a downgrade when the data directory was upgraded by a newer major version. For example, a server may report that it cannot downgrade from 9.7.4 to 8.0.46. Do not try to force the older binary to open a newer data directory. A safer rollback is normally to restore a backup created before the upgrade into a clean, compatible target-version data directory. Do not delete or overwrite the original datadir until the database owner has confirmed the backup and rollback plan."
        },
        {
          "type": "subheading",
          "text": "Port 3306 already in use"
        },
        {
          "type": "code",
          "text": "ss -lntp | grep ':3306'\nlsof -nP -iTCP:3306 -sTCP:LISTEN\nsystemctl status mysqld\nps -ef | grep '[m]ysqld'\n# Inspect configured socket, port and datadir:\ngrep -RniE '^(port|socket|datadir)' /etc/my.cnf /etc/my.cnf.d/ 2>/dev/null"
        },
        {
          "type": "p",
          "text": "Find the process holding the port before changing configuration. Two database instances should not be started against the same datadir."
        }
      ]
    },
    {
      "num": 12,
      "title": "Java, JDK and Apache Tomcat",
      "blocks": [
        {
          "type": "p",
          "text": "The JDK provides Java tools and runtime components. Tomcat is a Java servlet container used to run Java web applications such as WAR files."
        },
        {
          "type": "subheading",
          "text": "Java version and paths"
        },
        {
          "type": "code",
          "text": "java -version\njavac -version\nwhich java\nreadlink -f \"$(which java)\"\necho \"$JAVA_HOME\"\nps -ef | grep '[j]ava'"
        },
        {
          "type": "p",
          "text": "Java 8 is an older release line. Its security support depends on the vendor, distribution and support agreement. Do not call a JDK release vulnerability-free without checking the vendor advisory and support status."
        },
        {
          "type": "subheading",
          "text": "Tomcat administration"
        },
        {
          "type": "code",
          "text": "systemctl status tomcat\nps -ef | grep '[o]rg.apache.catalina'\nss -lntp | grep -E ':8080|:8005|:8009'\ntail -n 100 /path/to/tomcat/logs/catalina.out"
        },
        {
          "type": "p",
          "text": "Tomcat's common directories include bin (startup scripts), conf (configuration), logs, webapps (applications), work and temp. Real installation paths vary."
        },
        {
          "type": "subheading",
          "text": "Tomcat users and password digest"
        },
        {
          "type": "p",
          "text": "tomcat-users.xml defines users, roles and authentication settings. The Manager application requires appropriate roles. Use strong unique credentials and restrict Manager access to trusted networks."
        },
        {
          "type": "code",
          "text": "grep -nE 'User|role' /path/to/tomcat/conf/tomcat-users.xml\n# Digest utility syntax varies by Tomcat release:\n/path/to/tomcat/bin/digest.sh -a sha-512 'StrongPassword'"
        },
        {
          "type": "p",
          "text": "A digest tool's output format must match the configured Realm and Tomcat version. Do not assume that placing a digest in tomcat-users.xml is correct for every authentication configuration."
        },
        {
          "type": "subheading",
          "text": "AJP connector"
        },
        {
          "type": "p",
          "text": "AJP is a protocol often used between a web server and Tomcat. If secretRequired is true, configure a strong shared secret on both ends. Do not expose AJP to untrusted networks."
        },
        {
          "type": "subheading",
          "text": "Common Tomcat checks"
        },
        {
          "type": "list",
          "items": [
            "HTTP 404: confirm application context path and deployment status.",
            "HTTP 401/403: check authentication, roles and access constraints.",
            "Port conflict: use ss or lsof to identify the listener.",
            "Startup failure: inspect catalina.out and dated Tomcat logs.",
            "Wrong configuration edited: confirm the actual running process path and CATALINA_BASE before editing."
          ]
        }
      ]
    },
    {
      "num": 13,
      "title": "Node.js, npm and PM2",
      "blocks": [
        {
          "type": "p",
          "text": "Node.js runs JavaScript outside a browser. npm installs packages. PM2 is a process manager that can keep Node applications running and manage logs and startup."
        },
        {
          "type": "code",
          "text": "node -v\nnpm -v\nwhich node\nreadlink -f \"$(which node)\"\nnpm list -g --depth=0\npm install -g pm2\npm2 list\npm2 logs\npm2 describe appname"
        },
        {
          "type": "subheading",
          "text": "Multiple Node installations"
        },
        {
          "type": "p",
          "text": "A host may have Node installed through the OS package manager and another version under /opt or a version manager. The shell PATH decides which binary runs. A scanner may detect a different copy than the one returned by node -v."
        },
        {
          "type": "code",
          "text": "type -a node\nwhereis node\nfind /opt /usr/local /usr/bin -type f -name node 2>/dev/null\nps -ef | grep '[n]ode'"
        },
        {
          "type": "subheading",
          "text": "Safe upgrade checklist"
        },
        {
          "type": "list",
          "items": [
            "Identify the exact Node binary used by the service.",
            "Check the application's supported Node major version.",
            "Record npm dependencies and lockfile.",
            "Back up service definitions and application configuration.",
            "Upgrade the intended installation, not an unrelated copy.",
            "Restart through PM2 or systemd and test the application."
          ]
        },
        {
          "type": "p",
          "text": "A version command showing Node v26.13.1 is useful evidence, but it does not prove every Node installation or bundled dependency on the host is remediated."
        }
      ]
    },
    {
      "num": 14,
      "title": "Networking, DNS, Netplan and connectivity",
      "blocks": [
        {
          "type": "subheading",
          "text": "Inspect network configuration"
        },
        {
          "type": "code",
          "text": "ip -br addr\nip addr show\nip route\nip route get 8.8.8.8\nip link show\nresolvectl status\ncat /etc/resolv.conf\nhostnamectl"
        },
        {
          "type": "subheading",
          "text": "Connectivity tools"
        },
        {
          "type": "code",
          "text": "ping -c 4 10.0.0.1\ngetent hosts example.com\nnslookup example.com\ndig example.com\ncurl -Iv https://example.com\nnc -vz 10.0.0.10 443\ntraceroute 10.0.0.10"
        },
        {
          "type": "p",
          "text": "Ping tests ICMP, not necessarily application connectivity. A server may block ICMP while HTTPS works. Use a TCP test such as nc and an application-level test such as curl."
        },
        {
          "type": "subheading",
          "text": "Netplan on Ubuntu"
        },
        {
          "type": "code",
          "text": "ls -l /etc/netplan/\nsudo netplan get\nsudo netplan generate\nsudo netplan try\nsudo netplan apply"
        },
        {
          "type": "p",
          "text": "Use netplan try for remote changes where supported because it offers a rollback window. Validate YAML indentation and preserve console or out-of-band access when changing a remote server's IP, gateway or bond."
        },
        {
          "type": "subheading",
          "text": "Adding an additional address"
        },
        {
          "type": "p",
          "text": "A temporary address can be added with ip addr, but it may disappear after reboot. A persistent address should be configured using the network manager used by that OS (Netplan, NetworkManager or another supported tool)."
        },
        {
          "type": "code",
          "text": "ip addr show dev eno2\nip addr add 192.168.1.2/24 dev eno2\nip addr show dev eno2\n# Remove the temporary address if needed:\nip addr del 192.168.1.2/24 dev eno2"
        },
        {
          "type": "p",
          "text": "Choose the correct prefix length and check for duplicate IP addresses, routing conflicts and firewall policy before applying an address."
        }
      ]
    },
    {
      "num": 15,
      "title": "TLS certificates and HTTPS",
      "blocks": [
        {
          "type": "p",
          "text": "TLS encrypts traffic and helps clients verify the server identity. A certificate includes a subject, SAN names, issuer, validity period and public key."
        },
        {
          "type": "subheading",
          "text": "Check certificate details"
        },
        {
          "type": "code",
          "text": "openssl x509 -in server.crt -noout -subject -issuer -dates\nopenssl x509 -in server.crt -noout -ext subjectAltName\nopenssl x509 -in server.crt -noout -text"
        },
        {
          "type": "subheading",
          "text": "Check a remote endpoint"
        },
        {
          "type": "code",
          "text": "openssl s_client -connect example.com:443 -servername example.com </dev/null\ncurl -Iv https://example.com"
        },
        {
          "type": "subheading",
          "text": "Expiry date only"
        },
        {
          "type": "code",
          "text": "openssl x509 -in server.crt -noout -enddate"
        },
        {
          "type": "p",
          "text": "The SAN extension is important: modern clients validate the requested hostname against Subject Alternative Names. A certificate may be valid by date but still fail because the hostname or IP address is not included."
        },
        {
          "type": "subheading",
          "text": "CA trust on Ubuntu"
        },
        {
          "type": "code",
          "text": "sudo cp company-root-ca.crt /usr/local/share/ca-certificates/company-root-ca.crt"
        },
        {
          "type": "p",
          "text": "sudo update-ca-certificates Use a trusted, verified CA certificate from the correct security team. Never install an unknown certificate just to suppress a TLS warning."
        }
      ]
    },
    {
      "num": 16,
      "title": "SELinux, firewalld and host security",
      "blocks": [
        {
          "type": "subheading",
          "text": "SELinux modes"
        },
        {
          "type": "table",
          "header": [
            "Mode",
            "Meaning"
          ],
          "rows": [
            [
              "Enforcing",
              "Policy is enforced; denied actions are blocked"
            ],
            [
              "Permissive",
              "Policy violations are logged but not blocked"
            ],
            [
              "Disabled",
              "SELinux is not active"
            ]
          ]
        },
        {
          "type": "code",
          "text": "getenforce\nsestatus\nls -Z /var/www/html\nausearch -m AVC -ts recent\nrestorecon -Rv /var/www/html"
        },
        {
          "type": "p",
          "text": "Prefer fixing labels and policy over disabling SELinux. For example, a reverse proxy may need permission to connect to an upstream network service. Diagnose AVC denials and apply the narrowest supported policy."
        },
        {
          "type": "subheading",
          "text": "firewalld"
        },
        {
          "type": "code",
          "text": "systemctl status firewalld\nfirewall-cmd --state\nfirewall-cmd --get-active-zones\nfirewall-cmd --list-all\nfirewall-cmd --add-port=8081/tcp --permanent\nfirewall-cmd --reload"
        },
        {
          "type": "p",
          "text": "A firewall rule only controls network access; it does not start a service or make the application listen on that port."
        },
        {
          "type": "subheading",
          "text": "Security basics"
        },
        {
          "type": "list",
          "items": [
            "Keep only required services and listening ports.",
            "Use SSH keys where possible and restrict privileged access.",
            "Use unique secrets and protect private keys and database credentials.",
            "Patch supported OS and application components.",
            "Centralize logs and monitor failed authentication.",
            "Avoid public exposure of database, cache, Tomcat Manager and administrative ports."
          ]
        }
      ]
    },
    {
      "num": 17,
      "title": "Logging, rsyslog, cron and automation",
      "blocks": [
        {
          "type": "subheading",
          "text": "Log locations"
        },
        {
          "type": "table",
          "header": [
            "Distribution",
            "Common system log"
          ],
          "rows": [
            [
              "Ubuntu",
              "/var/log/syslog and /var/log/auth.log"
            ],
            [
              "Rocky/RHEL",
              "/var/log/messages and /var/log/secure"
            ],
            [
              "Nginx",
              "/var/log/nginx/access.log and error.log"
            ],
            [
              "Tomcat",
              "$CATALINA_BASE/logs/"
            ],
            [
              "systemd",
              "journalctl"
            ]
          ]
        },
        {
          "type": "subheading",
          "text": "Rsyslog forwarding"
        },
        {
          "type": "p",
          "text": "Rsyslog can forward selected facility/severity messages to a central log collector. UDP is simple but does not guarantee delivery; TCP is generally more reliable. Confirm the collector's address, port, protocol and security requirements."
        },
        {
          "type": "code",
          "text": "# Example forwarding rules (collector and port must be approved):\nauth.*,authpriv.* @siem.example.internal:10514\n# TCP forwarding uses @@ in traditional rsyslog syntax:\nauth.*,authpriv.* @@siem.example.internal:10514\n# Validate and restart:\nrsyslogd -N1\nsystemctl restart rsyslog\nsystemctl status rsyslog"
        },
        {
          "type": "subheading",
          "text": "Cron syntax"
        },
        {
          "type": "p",
          "text": "A cron line has five time fields followed by the command: minute, hour, day of month, month, day of week."
        },
        {
          "type": "code",
          "text": "crontab -e\ncrontab -l\n# Run every two hours:\n0 */2 * * * /usr/bin/truncate -s 0 /var/log/example.log"
        },
        {
          "type": "p",
          "text": "Truncating a log every two hours is usually not the best log-management approach. Prefer logrotate so logs are rotated, compressed, retained and recreated with correct ownership. If truncation is explicitly required, confirm the application can handle it and use the correct absolute path."
        },
        {
          "type": "subheading",
          "text": "Logrotate"
        },
        {
          "type": "code",
          "text": "/etc/logrotate.conf\n/etc/logrotate.d/\nlogrotate -d /etc/logrotate.conf   # debug/dry-run\nlogrotate -f /etc/logrotate.conf   # force; use carefully"
        },
        {
          "type": "subheading",
          "text": "Shell script safety"
        },
        {
          "type": "list",
          "items": [
            "Use absolute paths in cron jobs.",
            "Redirect output to a log or monitoring system.",
            "Use flock to prevent overlapping jobs when necessary.",
            "Check exit codes and report failures.",
            "Quote variables and validate input before destructive actions."
          ]
        }
      ]
    },
    {
      "num": 18,
      "title": "Caching and supporting services",
      "blocks": [
        {
          "type": "subheading",
          "text": "Valkey / Redis concepts"
        },
        {
          "type": "p",
          "text": "Valkey and Redis are in-memory data stores often used for caching, queues and fast key-value operations. Confirm which implementation and version your application supports."
        },
        {
          "type": "code",
          "text": "systemctl status valkey\nss -lntp | grep ':6379'\nvalkey-cli ping\nvalkey-cli INFO server"
        },
        {
          "type": "subheading",
          "text": "Memcached"
        },
        {
          "type": "p",
          "text": "Memcached is an in-memory cache. It is commonly accessed over TCP port 11211. Do not expose it to untrusted networks."
        },
        {
          "type": "code",
          "text": "systemctl status memcached\nss -lntp | grep ':11211'\nmemcached -h | head"
        },
        {
          "type": "subheading",
          "text": "PHP memcache modules"
        },
        {
          "type": "p",
          "text": "The PHP extensions named memcache and memcached are different modules. Applications may require one specific extension. Check the application dependency list and verify the loaded module in the relevant PHP runtime."
        },
        {
          "type": "code",
          "text": "php -m | grep -Ei 'memcache|memcached'\nphp --ri memcache\nphp --ri memcached"
        }
      ]
    },
    {
      "num": 19,
      "title": "KVM and libvirt virtualization",
      "blocks": [
        {
          "type": "p",
          "text": "KVM provides Linux kernel virtualization support. QEMU provides machine emulation and virtual devices. Libvirt manages virtual machines, networks and storage pools."
        },
        {
          "type": "subheading",
          "text": "VM management"
        },
        {
          "type": "code",
          "text": "virsh list --all\nvirsh dominfo vm-name\nvirsh domstate vm-name\nvirsh autostart vm-name\nvirsh autostart --disable vm-name\nvirsh start vm-name\nvirsh shutdown vm-name\nvirsh console vm-name"
        },
        {
          "type": "subheading",
          "text": "Host checks"
        },
        {
          "type": "code",
          "text": "systemctl status libvirtd\nsystemctl status virtqemud\nlsmod | grep kvm\nvirsh net-list --all\nvirsh pool-list --all\ndf -hT"
        },
        {
          "type": "p",
          "text": "Service names vary by libvirt packaging and distribution. On modular libvirt systems, daemons such as virtqemud may be used."
        },
        {
          "type": "subheading",
          "text": "VM fails to start"
        },
        {
          "type": "list",
          "items": [
            "Check the exact virsh error and libvirt/QEMU journal logs.",
            "Check that disk image and ISO paths exist.",
            "Check storage pool state and free disk space.",
            "Check VM XML for missing devices or invalid paths.",
            "Confirm CPU virtualization support and permissions."
          ]
        },
        {
          "type": "p",
          "text": "A stale ISO path can stop a VM from booting. Verify every referenced disk and installation media path before changing VM XML."
        }
      ]
    },
    {
      "num": 20,
      "title": "Server migrations and operational runbooks",
      "blocks": [
        {
          "type": "subheading",
          "text": "Pre-migration checklist"
        },
        {
          "type": "list",
          "items": [
            "Record hostname, IPs, OS release, kernel, CPU, memory, disks and mounts.",
            "Inventory services, ports, packages, repositories, users, cron jobs and firewall rules.",
            "Document application paths, service units, environment files and secrets location.",
            "Confirm DNS, certificates, load balancers, monitoring and SIEM integration.",
            "Take and test backups; identify rollback owner and rollback trigger.",
            "Agree downtime, validation owner and communication plan."
          ]
        },
        {
          "type": "subheading",
          "text": "Cutover checklist"
        },
        {
          "type": "list",
          "items": [
            "Freeze changes and take final data sync or backup.",
            "Stop services in the correct dependency order.",
            "Move traffic or update DNS/load balancer as planned.",
            "Start services in dependency order.",
            "Test application endpoints, database operations, background jobs and integrations.",
            "Monitor logs, CPU, memory, disk, network and error rates.",
            "Keep the old host intact until acceptance and rollback period are complete."
          ]
        },
        {
          "type": "subheading",
          "text": "Inventory commands"
        },
        {
          "type": "code",
          "text": "hostnamectl\ncat /etc/os-release\nuname -r\nlscpu\nfree -h\nlsblk -f\ndf -hT\nip -br addr\nip route\nss -lntup\nsystemctl --failed\nsystemctl list-unit-files --type=service"
        },
        {
          "type": "p",
          "text": "Keep sensitive information such as passwords, private keys, tokens and full connection strings out of inventory reports."
        }
      ]
    },
    {
      "num": 21,
      "title": "Troubleshooting playbooks",
      "blocks": [
        {
          "type": "subheading",
          "text": "Service will not start"
        },
        {
          "type": "code",
          "text": "systemctl status SERVICE --no-pager\njournalctl -u SERVICE -n 100 --no-pager\nsystemctl cat SERVICE\nss -lntup\n# Run the service's configuration test if available"
        },
        {
          "type": "p",
          "text": "Check configuration syntax, file permissions, missing directories, port conflicts, environment variables and SELinux denials."
        },
        {
          "type": "subheading",
          "text": "Nginx returns 502"
        },
        {
          "type": "list",
          "items": [
            "Check that PHP-FPM or the upstream application is active.",
            "Check the expected IP/port or Unix socket.",
            "Check socket ownership and permissions.",
            "Check application logs and Nginx error log.",
            "Check SELinux network-connect permissions when using an upstream TCP connection."
          ]
        },
        {
          "type": "subheading",
          "text": "Disk is full"
        },
        {
          "type": "code",
          "text": "df -hT\ndf -ih\ndu -xhd1 /var 2>/dev/null | sort -h\nfind /var/log -type f -size +100M -ls\nlsof +L1"
        },
        {
          "type": "p",
          "text": "A deleted file can still consume disk space if a process has it open. Restart or signal the owning process only after identifying the application impact."
        },
        {
          "type": "subheading",
          "text": "DNS or hostname issue"
        },
        {
          "type": "code",
          "text": "hostnamectl\ngetent hosts hostname\ngetent hosts example.com\ncat /etc/hosts\nresolvectl status\ncat /etc/resolv.conf"
        },
        {
          "type": "p",
          "text": "A sudo message such as 'unable to resolve host' often means the configured hostname does not resolve through /etc/hosts or DNS. Verify the intended hostname and local host mapping."
        },
        {
          "type": "subheading",
          "text": "Port already in use"
        },
        {
          "type": "code",
          "text": "ss -lntup | grep ':PORT'\nlsof -nP -iTCP:PORT -sTCP:LISTEN\nps -fp PID"
        },
        {
          "type": "p",
          "text": "Identify the owning process before stopping anything. Do not kill a process just because it occupies a port; it may be a valid service."
        },
        {
          "type": "subheading",
          "text": "Remote network change"
        },
        {
          "type": "p",
          "text": "Before changing IP, route, bond or firewall rules over SSH, confirm console access or a tested rollback path. A mistaken default route or interface change can disconnect the session."
        }
      ]
    },
    {
      "num": 22,
      "title": "Audit command cheat sheets",
      "blocks": [
        {
          "type": "subheading",
          "text": "Compact server health audit"
        },
        {
          "type": "code",
          "text": "echo '===== HOST ====='\nhostnamectl\ncat /etc/os-release\nuname -r\necho '===== UPTIME / LOAD ====='\nuptime\nfree -h\necho '===== DISK ====='\nlsblk -f\ndf -hT\ndf -ih\necho '===== NETWORK ====='\nip -br addr\nip route\nss -lntup\necho '===== SERVICES ====='\nsystemctl --failed\nsystemctl list-units --type=service --state=running\necho '===== RECENT ERRORS ====='\njournalctl -p err -n 50 --no-pager"
        },
        {
          "type": "subheading",
          "text": "Web stack audit"
        },
        {
          "type": "code",
          "text": "echo '===== NGINX ====='\nnginx -v 2>&1\nnginx -t\nsystemctl is-active nginx\nss -lntp | grep -E ':80|:443'\necho '===== PHP ====='\nphp -v\nphp -m | sort\nphp-fpm -v 2>&1\nsystemctl is-active php-fpm\nss -lntp | grep ':9000'\necho '===== TOMCAT / JAVA ====='\njava -version 2>&1\nps -ef | grep -E '[o]rg.apache.catalina|[j]ava'"
        },
        {
          "type": "subheading",
          "text": "Database audit"
        },
        {
          "type": "code",
          "text": "mysql --version\nsystemctl is-active mysqld\nss -lntp | grep ':3306'\ndf -hT\nps -ef | grep '[m]ysqld'\n# If credentials and permissions are approved:\nmysql -uroot -p -e 'SELECT VERSION(); SHOW DATABASES;'"
        },
        {
          "type": "subheading",
          "text": "Package and kernel evidence"
        },
        {
          "type": "code",
          "text": "# Ubuntu:\napt-cache policy nginx\nuname -r\ndpkg -l | grep -E 'linux-image|nginx|php'\n# Rocky:\ndnf repolist --enabled\ndnf --showduplicates list nginx\nrpm -qa | grep -E 'kernel|nginx|php'\nuname -r"
        },
        {
          "type": "p",
          "text": "Before sharing audit output externally, redact IP addresses, usernames, internal DNS names, tokens, certificate private material and other confidential infrastructure details."
        }
      ]
    },
    {
      "num": 23,
      "title": "Practice questions and answers",
      "blocks": [],
      "qa": [
        {
          "num": 1,
          "q": "What is the difference between a kernel and an OS release?",
          "a": "The kernel is the core that manages hardware and system resources. The OS release identifies the distribution version and its user-space packages."
        },
        {
          "num": 2,
          "q": "What does df -h show?",
          "a": "Filesystem capacity and usage in human-readable units."
        },
        {
          "num": 3,
          "q": "How is df -i different?",
          "a": "It shows inode usage. A filesystem can run out of inodes even with free disk capacity."
        },
        {
          "num": 4,
          "q": "What is the difference between systemctl restart and reload?",
          "a": "Restart stops and starts a service. Reload asks a service to re-read configuration when supported."
        },
        {
          "num": 5,
          "q": "Why run nginx -t before reload?",
          "a": "It checks Nginx configuration syntax and catches many errors before the live service reloads."
        },
        {
          "num": 6,
          "q": "What is a reverse proxy?",
          "a": "A server that accepts client requests and forwards them to another server or application."
        },
        {
          "num": 7,
          "q": "What is PHP-FPM?",
          "a": "A FastCGI process manager that runs PHP workers for web servers such as Nginx."
        },
        {
          "num": 8,
          "q": "Why can CLI PHP and PHP-FPM show different modules?",
          "a": "They may use different PHP versions, ini files, extension directories or service environments."
        },
        {
          "num": 9,
          "q": "Why should a database backup be tested?",
          "a": "A backup file may be incomplete, corrupt, inconsistent or impossible to restore with the intended procedure."
        },
        {
          "num": 10,
          "q": "Why is a major MySQL downgrade risky?",
          "a": "A newer server may have changed the data dictionary and on-disk formats. The older server may reject or corrupt that datadir."
        },
        {
          "num": 11,
          "q": "What does uname -r show?",
          "a": "The currently running kernel release."
        },
        {
          "num": 12,
          "q": "Why might a Qualys finding remain after an upgrade?",
          "a": "The host may not have been rescanned, another vulnerable copy may exist, or an old process/binary may still be running."
        },
        {
          "num": 13,
          "q": "What is SELinux Enforcing?",
          "a": "SELinux policy is actively enforced and denied actions are blocked."
        },
        {
          "num": 14,
          "q": "What does ss -lntup show?",
          "a": "Listening TCP/UDP sockets and, with sufficient privileges, the owning processes."
        },
        {
          "num": 15,
          "q": "Why is 127.0.0.1:9000 different from 0.0.0.0:9000?",
          "a": "127.0.0.1 listens only on loopback; 0.0.0.0 listens on all IPv4 interfaces."
        },
        {
          "num": 16,
          "q": "What is a certificate SAN?",
          "a": "Subject Alternative Name: the list of hostnames or IP identities the certificate is valid for."
        },
        {
          "num": 17,
          "q": "What is the purpose of netplan try?",
          "a": "It applies network changes with a timed confirmation/rollback mechanism, useful for remote changes."
        },
        {
          "num": 18,
          "q": "Why should AJP not be exposed publicly?",
          "a": "It is an application-server protocol intended for trusted proxy-to-Tomcat communication and should be restricted."
        },
        {
          "num": 19,
          "q": "What is the difference between Valkey and Memcached?",
          "a": "Both are in-memory data services, but they have different protocols, data models and application compatibility."
        },
        {
          "num": 20,
          "q": "What should you do before deleting an old kernel?",
          "a": "Confirm the new kernel boots, retain a known-good fallback and use the supported package cleanup method."
        },
        {
          "num": 21,
          "q": "What is a zombie process?",
          "a": "A process that has exited but still has an entry awaiting its parent to collect its exit status."
        },
        {
          "num": 22,
          "q": "What is the safest first step when a service fails?",
          "a": "Read systemctl status and the service journal; do not immediately kill processes or reinstall packages."
        },
        {
          "num": 23,
          "q": "Why can a deleted log still use disk space?",
          "a": "A running process may still hold the deleted file open."
        },
        {
          "num": 24,
          "q": "What is the purpose of a maintenance window?",
          "a": "It provides an approved period for changes that may interrupt service, with owners and rollback plans."
        },
        {
          "num": 25,
          "q": "Why should secrets not be placed in shell history?",
          "a": "Shell history and process arguments may expose credentials to other users or logging systems."
        }
      ]
    },
    {
      "num": 24,
      "title": "Revision checklist and glossary",
      "blocks": [
        {
          "type": "subheading",
          "text": "Daily / weekly revision checklist"
        },
        {
          "type": "checklist",
          "items": [
            "Can I identify the OS, kernel, hostname and architecture?",
            "Can I check CPU, memory, disk, inode and filesystem usage?",
            "Can I find a service's status, logs, process and listening port?",
            "Can I inspect package versions and repository origin?",
            "Can I test Nginx, PHP-FPM, Tomcat and database health?",
            "Can I verify a certificate's dates and SAN entries?",
            "Can I inspect routes, DNS and interface configuration?",
            "Can I explain the impact of SELinux and firewall changes?",
            "Can I prove a backup can be restored?",
            "Can I verify a vulnerability remediation with package evidence and a fresh scan?",
            "Can I write a safe change plan and rollback procedure?",
            "Can I explain the cause of a production issue clearly to another team?"
          ]
        },
        {
          "type": "subheading",
          "text": "Glossary"
        },
        {
          "type": "glossary",
          "items": [
            {
              "term": "APT",
              "meaning": "Ubuntu/Debian package manager"
            },
            {
              "term": "DNF",
              "meaning": "Rocky/RHEL-family package manager"
            },
            {
              "term": "RPM",
              "meaning": "Package format and package database tooling"
            },
            {
              "term": "CVE",
              "meaning": "Public identifier for a known vulnerability"
            },
            {
              "term": "QID",
              "meaning": "Qualys vulnerability detection identifier"
            },
            {
              "term": "FPM",
              "meaning": "FastCGI Process Manager, commonly PHP-FPM"
            },
            {
              "term": "TLS",
              "meaning": "Protocol used to secure network communication"
            },
            {
              "term": "SAN",
              "meaning": "Certificate extension listing valid host identities"
            },
            {
              "term": "LVM",
              "meaning": "Logical Volume Manager"
            },
            {
              "term": "PV / VG / LV",
              "meaning": "Physical Volume / Volume Group / Logical Volume"
            },
            {
              "term": "SELinux",
              "meaning": "Linux mandatory access-control security system"
            },
            {
              "term": "AJP",
              "meaning": "Apache JServ Protocol, often used with Tomcat"
            },
            {
              "term": "Datadir",
              "meaning": "Directory where a database stores its data"
            },
            {
              "term": "Reverse proxy",
              "meaning": "Server that forwards requests to an upstream service"
            },
            {
              "term": "Rollback",
              "meaning": "Returning to a known-good state after a failed change"
            },
            {
              "term": "Runbook",
              "meaning": "Documented step-by-step operational procedure"
            }
          ]
        },
        {
          "type": "rule",
          "title": "A practical rule to remember",
          "text": "Inspect → Plan → Back up → Change → Verify → Document.",
          "note": "This sequence applies to package upgrades, web-stack changes, database work, network changes, certificate replacement and production troubleshooting."
        }
      ]
    }
  ]
};
