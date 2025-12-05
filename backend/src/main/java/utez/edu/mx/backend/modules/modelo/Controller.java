package utez.edu.mx.backend.modules.modelo;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import utez.edu.mx.backend.modules.modelo.dto.IMCDTO;
import utez.edu.mx.backend.modules.utils.ApiResponse;

@RestController
@RequestMapping("/api-imc")
@AllArgsConstructor
@CrossOrigin(origins = "*")
public class Controller {
    private Service service;

    @PostMapping("/calcular")
    public ResponseEntity<ApiResponse> calcular(@RequestBody IMCDTO dto){
        return service.calucularimc(dto);
    }
}
