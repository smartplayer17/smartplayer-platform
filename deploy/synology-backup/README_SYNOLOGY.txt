SmartPlayer.ge — Synology NAS ავტომატური ბექაფის ინსტრუქცია
==============================================================

1. ამოაარქივეთ ეს ZIP და ჩასვით ორივე ფაილი (sync_from_hetzner.sh და synology_backup_key)
   Synology File Station-ში შემდეგ საქაღალდეში:
   /volume1/Smartmedia/_SmartPlayer/

2. Synology DSM-ში გახსენით:
   Control Panel -> Task Scheduler -> Create -> Scheduled Task -> User-defined script

3. პარამეტრები:
   - General -> Task name: SmartPlayer Backup
   - General -> User: root
   - Schedule -> Daily, 03:30
   - Task Settings -> Run command:
     bash /volume1/Smartmedia/_SmartPlayer/sync_from_hetzner.sh

4. დააჭირეთ OK, შემდეგ მონიშნეთ შექმნილი Task და დააჭირეთ "Run" სატესტოდ.
   5-10 წამში საქაღალდეში /volume1/Smartmedia/_SmartPlayer/data/ გაჩნდება
   3 ქვესაქაღალდე: db/, media/, config/ და ლოგ-ფაილი backup.log.
