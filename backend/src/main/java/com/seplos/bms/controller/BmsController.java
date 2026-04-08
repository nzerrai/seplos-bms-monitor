package com.seplos.bms.controller;

import com.seplos.bms.model.*;
import com.seplos.bms.service.BmsSnapshotService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

/**
 * Contrôleur REST pour les données BMS basé sur le nouveau modèle
 */
@Slf4j
@RestController
@RequestMapping("/api/bms")
@CrossOrigin(origins = "*")
public class BmsController {

    private final BmsSnapshotService snapshotService;

    public BmsController(BmsSnapshotService snapshotService) {
        this.snapshotService = snapshotService;
    }

    /**
     * Récupère le dernier snapshot complet
     */
    @GetMapping("/latest/{deviceId}")
    public ResponseEntity<BmsSnapshot> getLatestSnapshot(@PathVariable String deviceId) {
        log.info("📥 Récupération du dernier snapshot pour: {}", deviceId);
        return snapshotService.getLatestSnapshot(deviceId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Récupère uniquement les données système
     */
    @GetMapping("/system/{deviceId}")
    public ResponseEntity<SystemData> getSystemData(@PathVariable String deviceId) {
        return snapshotService.getLatestSnapshot(deviceId)
                .map(snapshot -> ResponseEntity.ok(snapshot.getSystemData()))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Récupère uniquement les données de capacité
     */
    @GetMapping("/capacity/{deviceId}")
    public ResponseEntity<CapacityData> getCapacityData(@PathVariable String deviceId) {
        return snapshotService.getLatestSnapshot(deviceId)
                .map(snapshot -> ResponseEntity.ok(snapshot.getCapacityData()))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Récupère uniquement les données de tension
     */
    @GetMapping("/voltage/{deviceId}")
    public ResponseEntity<VoltageData> getVoltageData(@PathVariable String deviceId) {
        return snapshotService.getLatestSnapshot(deviceId)
                .map(snapshot -> ResponseEntity.ok(snapshot.getVoltageData()))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Récupère uniquement les données de courant
     */
    @GetMapping("/current/{deviceId}")
    public ResponseEntity<CurrentData> getCurrentData(@PathVariable String deviceId) {
        return snapshotService.getLatestSnapshot(deviceId)
                .map(snapshot -> ResponseEntity.ok(snapshot.getCurrentData()))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Récupère uniquement les données de température
     */
    @GetMapping("/temperature/{deviceId}")
    public ResponseEntity<TemperatureData> getTemperatureData(@PathVariable String deviceId) {
        return snapshotService.getLatestSnapshot(deviceId)
                .map(snapshot -> ResponseEntity.ok(snapshot.getTemperatureData()))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Récupère uniquement les données des cellules
     */
    @GetMapping("/cells/{deviceId}")
    public ResponseEntity<CellsData> getCellsData(@PathVariable String deviceId) {
        return snapshotService.getLatestSnapshot(deviceId)
                .map(snapshot -> ResponseEntity.ok(snapshot.getCellsData()))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Récupère uniquement les températures des cellules
     */
    @GetMapping("/cell-temperature/{deviceId}")
    public ResponseEntity<CellTemperatureData> getCellTemperatureData(@PathVariable String deviceId) {
        return snapshotService.getLatestSnapshot(deviceId)
                .map(snapshot -> ResponseEntity.ok(snapshot.getCellTemperatureData()))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Récupère uniquement les alarmes/protections
     */
    @GetMapping("/pic/{deviceId}")
    public ResponseEntity<PicData> getPicData(@PathVariable String deviceId) {
        return snapshotService.getLatestSnapshot(deviceId)
                .map(snapshot -> ResponseEntity.ok(snapshot.getPicData()))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Récupère uniquement les informations générales
     */
    @GetMapping("/info/{deviceId}")
    public ResponseEntity<InfoData> getInfoData(@PathVariable String deviceId) {
        return snapshotService.getLatestSnapshot(deviceId)
                .map(snapshot -> ResponseEntity.ok(snapshot.getInfoData()))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Récupère uniquement les paramètres
     */
    @GetMapping("/settings/{deviceId}")
    public ResponseEntity<SettingsData> getSettingsData(@PathVariable String deviceId) {
        return snapshotService.getLatestSnapshot(deviceId)
                .map(snapshot -> ResponseEntity.ok(snapshot.getSettingsData()))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Récupère uniquement les fonctions
     */
    @GetMapping("/function/{deviceId}")
    public ResponseEntity<FunctionData> getFunctionData(@PathVariable String deviceId) {
        return snapshotService.getLatestSnapshot(deviceId)
                .map(snapshot -> ResponseEntity.ok(snapshot.getFunctionData()))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Récupère un résumé des données principales
     */
    @GetMapping("/summary/{deviceId}")
    public ResponseEntity<Map<String, Object>> getSummary(@PathVariable String deviceId) {
        return snapshotService.getLatestSnapshot(deviceId)
                .map(snapshot -> {
                    SystemData system = snapshot.getSystemData();
                    CapacityData capacity = snapshot.getCapacityData();
                    TemperatureData temperature = snapshot.getTemperatureData();
                    
                    Map<String, Object> summary = Map.of(
                        "deviceId", snapshot.getDeviceId(),
                        "timestamp", snapshot.getTimestamp(),
                        "soc", system != null ? (system.getSoc() != null ? system.getSoc() : 0) : 0,
                        "voltage", system != null ? (system.getBatteryVoltage() != null ? system.getBatteryVoltage() : 0) : 0,
                        "current", system != null ? (system.getCurrent() != null ? system.getCurrent() : 0) : 0,
                        "temperature", temperature != null ? (temperature.getAverageCell() != null ? temperature.getAverageCell() : 0) : 0
                    );
                    
                    return ResponseEntity.ok(summary);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Récupère tous les snapshots d'un device
     */
    @GetMapping("/device/{deviceId}")
    public ResponseEntity<List<BmsSnapshot>> getAllSnapshots(@PathVariable String deviceId) {
        log.info("📥 Récupération de tous les snapshots pour: {}", deviceId);
        List<BmsSnapshot> snapshots = snapshotService.getAllSnapshotsByDevice(deviceId);
        return ResponseEntity.ok(snapshots);
    }

    /**
     * Récupère les snapshots dans une plage de dates
     */
    @GetMapping("/device/{deviceId}/range")
    public ResponseEntity<List<BmsSnapshot>> getSnapshotsBetween(
            @PathVariable String deviceId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end) {
        log.info("📥 Récupération des snapshots entre {} et {} pour: {}", start, end, deviceId);
        List<BmsSnapshot> snapshots = snapshotService.getSnapshotsBetween(deviceId, start, end);
        return ResponseEntity.ok(snapshots);
    }

    /**
     * Récupère les snapshots récents
     */
    @GetMapping("/recent")
    public ResponseEntity<List<BmsSnapshot>> getRecentSnapshots(
            @RequestParam(defaultValue = "24") int hours) {
        log.info("📥 Récupération des snapshots des {} dernières heures", hours);
        List<BmsSnapshot> snapshots = snapshotService.getRecentSnapshots(hours);
        return ResponseEntity.ok(snapshots);
    }

    /**
     * Supprime les anciennes données
     */
    @DeleteMapping("/cleanup")
    public ResponseEntity<String> cleanupOldData(
            @RequestParam(defaultValue = "30") int daysToKeep) {
        log.info("🧹 Nettoyage des données de plus de {} jours", daysToKeep);
        snapshotService.deleteOldSnapshots(daysToKeep);
        return ResponseEntity.ok("Anciennes données supprimées avec succès");
    }

    /**
     * Statistiques par device
     */
    @GetMapping("/stats/{deviceId}")
    public ResponseEntity<Map<String, Object>> getDeviceStats(@PathVariable String deviceId) {
        long count = snapshotService.countByDevice(deviceId);
        
        Map<String, Object> stats = Map.of(
            "deviceId", deviceId,
            "totalSnapshots", count
        );
        
        return ResponseEntity.ok(stats);
    }

    /**
     * Endpoint de test pour injecter des données MQTT (désactivé - utiliser le service temps réel)
     */
    @PostMapping("/test-data")
    public ResponseEntity<String> injectTestData(@RequestBody String jsonPayload) {
        log.info("💉 Injection de données de test désactivée - utiliser MQTT temps réel");
        return ResponseEntity.ok("Endpoint désactivé - Les données proviennent de MQTT en temps réel");
    }

    /**
     * Statut de la connexion et des données
     */
    @GetMapping("/status")
    public ResponseEntity<Map<String, Object>> getStatus() {
        long totalSnapshots = snapshotService.countByDevice("SEPLOS-001");
        boolean hasData = totalSnapshots > 0;

        Map<String, Object> status = Map.of(
            "hasData", hasData,
            "totalSnapshots", totalSnapshots,
            "message", hasData ? "Données disponibles" : "Aucune donnée - En attente de connexion MQTT"
        );

        return ResponseEntity.ok(status);
    }
}
