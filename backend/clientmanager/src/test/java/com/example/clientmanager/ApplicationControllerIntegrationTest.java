package com.example.clientmanager;

import com.example.clientmanager.advisors.AdviseController;
import com.example.clientmanager.controller.ClientController;
import com.example.clientmanager.dto.AddressDto;
import com.example.clientmanager.dto.ClientDto;
import com.example.clientmanager.dto.ClientDtoModelMapper;
import com.example.clientmanager.model.AddressModel;
import com.example.clientmanager.model.ClientModel;
import com.example.clientmanager.service.ClientService;

import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.FilterType;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(
        controllers = ClientController.class,
        excludeFilters = {
                @ComponentScan.Filter(type = FilterType.ASSIGNABLE_TYPE, value = AdviseController.class)
        }
)
class ApplicationControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private ClientService clientService;

    @MockBean
    private ClientDtoModelMapper mapper;

    @MockBean
    private AdviseController adviseController;

    // ------------------------------------------------------------
    // HELPERS
    // ------------------------------------------------------------
    private ClientModel model(Long id) {
        ClientModel m = new ClientModel();
        m.setId(id);
        m.setName("Joan");
        m.setSurname("Pérez");
        m.setEdat(35);
        m.setDni("36521048S");
        m.setEmail("joan@test.com");
        return m;
    }

    private ClientModel modelWithAddresses(Long id) {
        ClientModel m = model(id);

        AddressModel a = new AddressModel();
        a.setId(10L);
        a.setStreet("Carrer Nou");
        a.setCity("Girona");
        a.setClientId(id);

        m.setAddresses(List.of(a));
        return m;
    }

    private ClientDto dto(Long id) {
        return new ClientDto(
                id,
                "Joan",
                "Pérez",
                35,
                "36521048S",
                "joan@test.com",
                List.of(new AddressDto(10L, "Carrer Nou", "Girona", id))
        );
    }

    // ------------------------------------------------------------
    // POST /clients
    // ------------------------------------------------------------
    @Test
    void testCreateClient() throws Exception {

        ClientDto dto = dto(null);
        ClientModel model = modelWithAddresses(1L);

        when(mapper.toModel(any())).thenReturn(model);
        when(adviseController.adviseCreateClient(any())).thenReturn(true);
        when(clientService.createClient(any())).thenReturn(model);
        when(mapper.toDto(any())).thenReturn(dto(1L));

        mockMvc.perform(post("/clients")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.dni").value("36521048S"));
    }

    // ------------------------------------------------------------
    // GET /clients/{id}
    // ------------------------------------------------------------
    @Test
    void testGetClientById() throws Exception {

        when(clientService.findById(anyLong())).thenReturn(modelWithAddresses(1L));
        when(mapper.toDto(any())).thenReturn(dto(1L));

        mockMvc.perform(get("/clients/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("joan@test.com"));
    }

    // ------------------------------------------------------------
    // GET /clients
    // ------------------------------------------------------------
    @Test
    void testGetClients() throws Exception {

        when(clientService.getAllClients()).thenReturn(List.of(modelWithAddresses(1L)));
        when(mapper.toDto(any())).thenReturn(dto(1L));

        mockMvc.perform(get("/clients"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].dni").value("36521048S"));
    }

    // ------------------------------------------------------------
    // PUT /clients/{id}
    // ------------------------------------------------------------
    @Test
    void testUpdateClient() throws Exception {

        ClientDto dto = dto(1L);
        ClientModel model = modelWithAddresses(1L);

        when(clientService.findByIdWithAddresses(1L)).thenReturn(model);
        when(mapper.toModel(any())).thenReturn(model);
        when(adviseController.adviseUpdateClient(any())).thenReturn(true);
        when(clientService.update(eq(1L), any())).thenReturn(model);
        when(mapper.toDto(any())).thenReturn(dto);

        mockMvc.perform(put("/clients/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1));
    }

    // ------------------------------------------------------------
    // DELETE /clients/{id}
    // ------------------------------------------------------------
    @Test
    void testDeleteClient() throws Exception {

        ClientModel model = modelWithAddresses(1L);

        when(clientService.findById(1L)).thenReturn(model);
        when(adviseController.adviseDeleteClient(any())).thenReturn(true);

        mockMvc.perform(delete("/clients/1"))
                .andExpect(status().isNoContent());
    }

    // ------------------------------------------------------------
    // PUT /clients/{id}/addresses
    // ------------------------------------------------------------
    @Test
    void testUpdateAddresses() throws Exception {

        ClientModel model = modelWithAddresses(1L);

        List<AddressDto> addresses = List.of(
                new AddressDto(10L, "Carrer Nou", "Girona", 1L)
        );

        when(clientService.findByIdWithAddresses(1L)).thenReturn(model);
        when(adviseController.adviseUpdateAddresses(any(), any())).thenReturn(true);
        when(clientService.updateAddresses(eq(1L), any())).thenReturn(model);
        when(mapper.toDto(any())).thenReturn(dto(1L));

        mockMvc.perform(put("/clients/1/addresses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(addresses)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1));
    }

    // ------------------------------------------------------------
    // DELETE /clients/{id}/addresses/{addressId}
    // ------------------------------------------------------------
    @Test
    void testDeleteAddress() throws Exception {

        ClientModel model = modelWithAddresses(1L);

        when(clientService.findByIdWithAddresses(1L)).thenReturn(model);
        when(adviseController.adviseDeleteAddress(any(), eq(10L))).thenReturn(true);

        mockMvc.perform(delete("/clients/1/addresses/10"))
                .andExpect(status().isNoContent());
    }
}
