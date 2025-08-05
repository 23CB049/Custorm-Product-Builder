package com.phonebuilder.custombuilder.controller;

import com.phonebuilder.custombuilder.model.Phone;
import com.phonebuilder.custombuilder.service.PhoneService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/phones")
@RequiredArgsConstructor
public class PhoneController {

    private final PhoneService phoneService;

    @PostMapping
    public Phone addPhone(@RequestBody Phone phone) {
        return phoneService.addPhone(phone);
    }

    @GetMapping
    public List<Phone> getAllPhones() {
        return phoneService.getAllPhones();
    }

    @GetMapping("/{id}")
    public Phone getPhoneById(@PathVariable int id) {
        return phoneService.getPhoneById(id);
    }

    @GetMapping("/names")
    public List<Map<String, Object>> getAllPhoneNames() {
        return phoneService.getAllPhoneNames();
    }

    @DeleteMapping("/{id}")
    public void deletePhone(@PathVariable int id) {
        phoneService.deletePhone(id);
    }

    @GetMapping("/{id}/variant")
    public Map<String, Object> getPhoneVariantDetails(
            @PathVariable int id,
            @RequestParam(required = false) Integer ram,
            @RequestParam(required = false) Integer storage,
            @RequestParam(required = false) String color
    ) {
        return phoneService.getPhoneVariantDetails(id, ram, storage, color);
    }
}
