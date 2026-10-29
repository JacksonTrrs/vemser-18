package exercicio05;

import exercicio05.entities.Apartamento;
import exercicio05.entities.Casa;
import exercicio05.entities.Imovel;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Imovel[] portfolio = new Imovel[2];

        // Cadastramento dos imóveis
        for (int i = 0; i < portfolio.length; i++) {
            System.out.printf("%n--- Cadastro do Imóvel %d ---%n", (i + 1));
            System.out.print("Digite o tipo de imóvel (1 - Apartamento, 2 - Casa): ");
            int tipo = scanner.nextInt();
            scanner.nextLine(); // Limpa o buffer do Scanner

            System.out.print("Endereço: ");
            String endereco = scanner.nextLine();

            System.out.print("Área total (m²): ");
            double areaTotal = scanner.nextDouble();

            System.out.print("Valor base do aluguel: R$ ");
            double valorBase = scanner.nextDouble();

            if (tipo == 1) {
                System.out.print("Número do andar: ");
                int andar = scanner.nextInt();

                System.out.print("Valor do condomínio: R$ ");
                double condominio = scanner.nextDouble();

                portfolio[i] = new Apartamento(endereco, areaTotal, valorBase, andar, condominio);
            } else {
                System.out.print("Tamanho do quintal (m²): ");
                double quintal = scanner.nextDouble();

                System.out.print("Possui piscina (s/n)?: ");
                boolean piscina = scanner.next().equalsIgnoreCase("s");

                portfolio[i] = new Casa(endereco, areaTotal, valorBase, quintal, piscina);
            }
        }

        // Exibição dos resultados (Polimorfismo)
        System.out.println("\n======================= PORTFÓLIO DE IMÓVEIS (LOCAÇÃO) =======================");

        for (Imovel imovel : portfolio) {
            System.out.printf("Endereço: %s | Área: %.2fm² | Valor Total Locação: R$ %.2f%n",
                    imovel.getEndereco(),
                    imovel.getAreaTotal(),
                    imovel.calcularValorTotalLocacao());
        }

        scanner.close();
    }
}