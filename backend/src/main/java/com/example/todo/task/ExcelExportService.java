package com.example.todo.task;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.List;

@Service
public class ExcelExportService {
    public byte[] export(List<Task> tasks) throws IOException {
        try (Workbook wb = new XSSFWorkbook(); ByteArrayOutputStream out = new ByteArrayOutputStream()){
            Sheet sheet = wb.createSheet("Tareas");
            Row header = sheet.createRow(0);
            header.createCell(0).setCellValue("ID");
            header.createCell(1).setCellValue("Título");
            header.createCell(2).setCellValue("Completada");
            header.createCell(3).setCellValue("Creada");
            int r=1;
            for (Task t: tasks){
                Row row = sheet.createRow(r++);
                row.createCell(0).setCellValue(t.getId());
                row.createCell(1).setCellValue(t.getTitle());
                row.createCell(2).setCellValue(t.isCompleted());
                row.createCell(3).setCellValue(t.getCreatedAt().toString());
            }
            wb.write(out);
            return out.toByteArray();
        }
    }
}
