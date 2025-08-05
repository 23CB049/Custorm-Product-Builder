package com.phonebuilder.custombuilder.service;

import com.phonebuilder.custombuilder.model.Phone;
import com.phonebuilder.custombuilder.repository.PhoneRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
public class PhoneService {

    private final PhoneRepository phoneRepository;

    public Phone addPhone(Phone phone) {
        return phoneRepository.save(phone);
    }

    public List<Map<String, Object>> getAllPhonesSummary() {
        List<Phone> phones = phoneRepository.findAll();
        List<Map<String, Object>> result = new ArrayList<>();

        for (Phone phone : phones) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", phone.getId());
            map.put("name", phone.getName());
            result.add(map);
        }

        return result;
    }

    public List<Phone> getAllPhones() {
        return phoneRepository.findAll();
    }

    public Phone getPhoneById(int id) {
        return phoneRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Phone not found"));
    }

    public Map<String, Object> getPhoneVariantDetails(int id, Integer ram, Integer storage, String color) {
        Phone phone = getPhoneById(id);

        double basePrice = phone.getBasePrice();
        double finalPrice = basePrice;

        if (ram != null) {
            finalPrice += (ram - phone.getBaseRam()) * 500;
        }

        if (storage != null) {
            finalPrice += (storage - phone.getBaseStorage()) * 300;
        }

        Map<String, Object> result = new HashMap<>();
        result.put("phoneId", id);
        result.put("name", phone.getName());
        result.put("selectedRam", ram);
        result.put("selectedStorage", storage);
        result.put("color", color);
        result.put("finalPrice", finalPrice);

        return result;
    }
    public List<Map<String, Object>> getAllPhoneNames() {
        List<Phone> phones = phoneRepository.findAll();
        List<Map<String, Object>> result = new ArrayList<>();
        for (Phone phone : phones) {
            Map<String, Object> map = new HashMap<>();
            map.put("name", phone.getName());
            result.add(map);
        }
        return result;
    }



    public void deletePhone(int id) {
        phoneRepository.deleteById(id);
    }
}
