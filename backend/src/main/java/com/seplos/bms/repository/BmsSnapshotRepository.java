package com.seplos.bms.repository;

import com.seplos.bms.model.BmsSnapshot;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * Repository pour les snapshots BMS
 */
@Repository
public interface BmsSnapshotRepository extends JpaRepository<BmsSnapshot, Long> {

    // Trouver le dernier snapshot par deviceId
    Optional<BmsSnapshot> findFirstByDeviceIdOrderByTimestampDesc(String deviceId);

    // Trouver tous les snapshots d'un device
    List<BmsSnapshot> findByDeviceIdOrderByTimestampDesc(String deviceId);

    // Trouver les snapshots dans une plage de dates
    List<BmsSnapshot> findByDeviceIdAndTimestampBetweenOrderByTimestampDesc(
            String deviceId,
            LocalDateTime start,
            LocalDateTime end
    );

    // Trouver les snapshots récents (dernières X heures)
    List<BmsSnapshot> findByTimestampAfterOrderByTimestampDesc(LocalDateTime since);

    // Supprimer les anciennes données
    void deleteByTimestampBefore(LocalDateTime before);

    // Compter les snapshots par device
    long countByDeviceId(String deviceId);
}
