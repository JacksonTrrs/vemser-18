package exercicio01;

import exercicio01.entities.Produto;
import exercicio01.entities.ProdutoDigital;
import exercicio01.entities.ProdutoFisico;
import exercicio01.entities.ProdutoPromocional;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Produto[] produtos = cadastrarProdutos(scanner);
        listarPrecosFinais(produtos);
        scanner.close();

    }

    private static Produto[] cadastrarProdutos(Scanner scanner) {

        System.out.print("Quantos produtos deseja cadastrar? ");
        int quantidade = scanner.nextInt();
        Produto[] produtos = new Produto[quantidade];

        for (int i = 0; i < quantidade; i++) {
            System.out.printf("%nProduto " + (i + 1) + " --------------------------------");

            int tipoProduto;
            do {
                System.out.printf("%n%nDigite o tipo do produto (1 - Digital, 2 - Fisico, 3 - Promocional): ");
                tipoProduto = scanner.nextInt();
            } while (tipoProduto < 1 || tipoProduto > 3);

            scanner.nextLine();
            System.out.printf("%nNome: ");
            String nome = scanner.nextLine();
            System.out.print("Preço Base: ");
            double precoBase = scanner.nextDouble();

            switch (tipoProduto) {
                case 1:
                    System.out.print("Digite o tamanho do arquivo em MB: ");
                    double tamanhoArquivoMB = scanner.nextDouble();
                    produtos[i] = new ProdutoDigital(nome, precoBase, tamanhoArquivoMB);
                    System.out.printf("%nProduto digital cadastrado.");
                    break;
                case 2:
                    System.out.print("Digite o peso do produto em kg: ");
                    double peso = scanner.nextDouble();
                    System.out.print("Digite a taxa de frete em % do peso: ");
                    double taxaFrete = scanner.nextDouble() / 100;
                    produtos[i] = new ProdutoFisico(nome, precoBase, peso, taxaFrete);
                    System.out.printf("%nProduto físico cadastrado.");
                    break;
                case 3:
                    produtos[i] = new ProdutoPromocional(nome, precoBase);
                    System.out.printf("%nProduto promocional cadastrado.");
                    break;
                default:
                    System.out.println("Tipo de produto inválido.");
            }
            System.out.println();
        }
        return produtos;
    }

    private static void listarPrecosFinais(Produto[] produtos) {
        System.out.println("\nPreços finais dos produtos cadastrados:");
        for (Produto produto : produtos) {
            System.out.printf("Produto: %s, Preço Final: %.2f%n", produto.getNome(), produto.calcularPrecoFinal());
        }
    }

}
