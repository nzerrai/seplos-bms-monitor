package com.seplos.bms.service;

import com.seplos.bms.model.BmsSnapshot;
import com.seplos.bms.repository.BmsSnapshotRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * Service pour gérer les snapshots BMS
 */
@Slf4j
@Service
public class BmsSnapshotService {

    private final BmsSnapshotRepository repository;
    private final SimpMessagingTemplate messagingTemplate;

    public BmsSnapshotService(BmsSnapshotRepository repository,
                             SimpMessagingTemplate messagingTemplate) {
        this.repository = repository;
        this.messagingTemplate = messagingTemplate;
    }

    @Transactional
    public BmsSnapshot saveSnapshot(BmsSnapshot snapshot) {
        log.debug("Sauvegarde du snapshot BMS pour device: {}", snapshot.getDeviceId());
        
        BmsSnapshot saved = repository.save(snapshot);
        
        // Envoyer via WebSocket pour mise à jour temps réel
        messagingTemplate.convertAndSend("/topic/bms/" + snapshot.getDeviceId(), saved);
        
        return saved;
    }

    public Optional<BmsSnapshot> getLatestSnapshot(String deviceId) {
        return repository.findFirstByDeviceIdOrderByTimestampDesc(deviceId);
    }

    public List<BmsSnapshot> getAllSnapshotsByDevice(String deviceId) {
        return repository.findByDeviceIdOrderByTimestampDesc(deviceId);
    }

    public List<BmsSnapshot> getSnapshotsBetween(String deviceId, LocalDateTime start, LocalDateTime end) {
        return repository.findByDeviceIdAndTimestampBetweenOrderByTimestampDesc(deviceId, start, end);
    }

    public List<BmsSnapshot> getRecentSnapshots(int hours) {
        LocalDateTime since = LocalDateTime.now().minusHours(hours);
        return repository.findByTimestampAfterOrderByTimestampDesc(since);
    }

    @Transactional
    public void deleteOldSnapshots(int daysToKeep) {
        LocalDateTime cutoffDate = LocalDateTime.now().minusDays(daysToKeep);
        repository.deleteByTimestampBefore(cutoffDate);
        log.info("Snapshots supprimés avant: {}", cutoffDate);
    }

    public long countByDevice(String deviceId) {
        return repository.countByDeviceId(deviceId);
    }
}
