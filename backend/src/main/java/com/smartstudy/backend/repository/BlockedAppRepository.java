package com.smartstudy.backend.repository;

import com.smartstudy.backend.model.BlockedApp;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BlockedAppRepository extends JpaRepository<BlockedApp, Long> {
    List<BlockedApp> findByUserId(Long userId);
}
