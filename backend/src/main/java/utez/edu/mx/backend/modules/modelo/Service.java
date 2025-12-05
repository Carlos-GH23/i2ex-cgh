package utez.edu.mx.backend.modules.modelo;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import utez.edu.mx.backend.modules.modelo.dto.IMCDTO;
import utez.edu.mx.backend.modules.utils.ApiResponse;

@org.springframework.stereotype.Service
public class Service {
    public ResponseEntity<ApiResponse> calucularimc(IMCDTO dto) {
        double resul = dto.getAltura() * dto.getAltura();
        double imc = dto.getKg() / resul;

        ApiResponse body = new ApiResponse(
                "Operacion Exitosa",
                imc,
                HttpStatus.OK
        );
        return new ResponseEntity<>(body, body.getStatus());
    }
}
