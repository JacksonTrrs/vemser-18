package exercicio02;

import exercicio02.entities.Caminhao;
import exercicio02.entities.Carro;
import exercicio02.entities.Veiculo;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Veiculo[] frota = cadastrarVeiculos(scanner);
        listarImpostos(frota);
        scanner.close();
    }

    private static Veiculo[] cadastrarVeiculos(Scanner scanner) {
        System.out.print("Quantos veículos deseja cadastrar? ");
        int quantidade = scanner.nextInt();
        Veiculo[] veiculos = new Veiculo[quantidade];

        for (int i = 0; i < quantidade; i++) {
            System.out.printf("%nVeículo " + (i + 1) + " --------------------------------%n");

            int tipoVeiculo;
            do {
                System.out.print("Digite o tipo do veículo (1 - Carro, 2 - Caminhão): ");
                tipoVeiculo = scanner.nextInt();
            } while (tipoVeiculo < 1 || tipoVeiculo > 2);

            scanner.nextLine(); // Limpa o buffer do teclado

            System.out.print("Marca: ");
            String marca = scanner.nextLine();

            System.out.print("Modelo: ");
            String modelo = scanner.nextLine();

            System.out.print("Ano de Fabricação: ");
            int anoFabricacao = scanner.nextInt();

            System.out.print("Preço Base: ");
            double precoBase = scanner.nextDouble();

            switch (tipoVeiculo) {
                case 1:
                    System.out.print("Quantidade de portas: ");
                    int quantidadePortas = scanner.nextInt();

                    System.out.print("Tem ar-condicionado(s/n)?: ");
                    boolean temArCondicionado = scanner.next().equalsIgnoreCase("s");

                    veiculos[i] = new Carro(marca, modelo, anoFabricacao, precoBase, quantidadePortas, temArCondicionado);
                    System.out.println("Carro cadastrado com sucesso!");
                    break;

                case 2:
                    System.out.print("Capacidade de carga em toneladas: ");
                    double capacidadeCarga = scanner.nextDouble();

                    System.out.print("Quantidade de eixos: ");
                    int quantidadeEixos = scanner.nextInt();

                    veiculos[i] = new Caminhao(marca, modelo, anoFabricacao, precoBase, capacidadeCarga, quantidadeEixos);
                    System.out.println("Caminhão cadastrado com sucesso!");
                    break;
            }
        }
        return veiculos;
    }

    private static void listarImpostos(Veiculo[] veiculos) {
        System.out.println("\n--- Impostos dos veículos cadastrados ---");
        for (Veiculo veiculo : veiculos) {
            System.out.printf("Veículo: %s %s (Ano: %d) | Imposto a pagar: R$ %.2f%n",
                    veiculo.getMarca(),
                    veiculo.getModelo(),
                    veiculo.getAnoFabricacao(),
                    veiculo.calcularImposto());
        }
    }
}