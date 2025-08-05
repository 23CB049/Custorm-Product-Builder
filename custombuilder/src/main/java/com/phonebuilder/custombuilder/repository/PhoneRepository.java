package com.phonebuilder.custombuilder.repository;

import com.phonebuilder.custombuilder.model.Phone;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PhoneRepository extends JpaRepository<Phone, Integer> {
}
