package exercicio06;

import exercicio06.entities.Ingresso;
import exercicio06.entities.IngressoMeia;
import exercicio06.entities.IngressoVIP;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        List<Ingresso> listaIngressos = new ArrayList<>();

        boolean continuar = true;

        while (continuar) {
            System.out.println("\n--- CADASTRO DE INGRESSO ---");
            System.out.print("Tipo de Ingresso (1 - VIP, 2 - Meia Entrada): ");
            int tipo = scanner.nextInt();
            scanner.nextLine(); // Limpa o buffer do teclado

            System.out.print("Nome do Evento: ");
            String nomeEvento = scanner.nextLine();

            System.out.print("Preço Base: R$ ");
            double precoBase = scanner.nextDouble();

            if (tipo == 1) {
                System.out.print("Valor adicional do Camarote: R$ ");
                double valorCamarote = scanner.nextDouble();

                System.out.print("Tem Open Bar (s/n)?: ");
                boolean temOpenBar = scanner.next().toLowerCase().charAt(0) == 's';

                listaIngressos.add(new IngressoVIP(nomeEvento, precoBase, valorCamarote, temOpenBar));
            } else {
                scanner.nextLine(); // Limpa o buffer
                System.out.print("Documento Comprobatório (ex: CPF/Matrícula): ");
                String documento = scanner.nextLine();

                System.out.print("Percentual de Desconto (ex: 0.5 para 50%): ");
                double desconto = scanner.nextDouble();

                listaIngressos.add(new IngressoMeia(nomeEvento, precoBase, documento, desconto));
            }

            System.out.print("\nDeseja cadastrar outro ingresso? (s/n): ");
            continuar = scanner.next().toLowerCase().charAt(0) == 's';
        }

        System.out.println("\n======================= RESUMO DOS INGRESSOS VENDIDOS =======================");

        double valorTotalVendas = 0.0;

        for (Ingresso ingresso : listaIngressos) {
            double precoFinal = ingresso.calcularPrecoFinal();
            valorTotalVendas += precoFinal;

            System.out.printf("Evento: %s | Preço Final: R$ %.2f (%s)%n",
                    ingresso.getNomeEvento(),
                    precoFinal,
                    ingresso.getClass().getSimpleName());
        }

        System.out.printf("%nValor Total Vendido: R$ %.2f%n", valorTotalVendas);

        scanner.close();
    }
}