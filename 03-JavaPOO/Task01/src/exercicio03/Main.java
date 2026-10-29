package exercicio03;

import exercicio03.entities.Arqueiro;
import exercicio03.entities.Guerreiro;
import exercicio03.entities.Mago;
import exercicio03.entities.Personagem;

import java.util.Random;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // 1. ESCOLHA DO PERSONAGEM
        System.out.print("Escolha sua classe (1-Guerreiro, 2-Mago, 3-Arqueiro): ");
        int opcao = scanner.nextInt();

        Personagem jogador;
        if (opcao == 1) {
            jogador = new Guerreiro("Herói Guerreiro");
        } else if (opcao == 2) {
            jogador = new Mago("Herói Mago");
        } else {
            jogador = new Arqueiro("Herói Arqueiro");
        }

        // Inimigo
        Random random = new Random();
        int tipo = random.nextInt(3) + 1; // Gera 1, 2 ou 3

        Personagem inimigo;
        switch (tipo) {
            case 1: inimigo = new Guerreiro("Orc Furioso"); break;
            case 2: inimigo = new Mago("Lich Sombrio"); break;
            case 3: default: inimigo = new Arqueiro("Goblin Atirador"); break;
        }

        System.out.println("\nBatalha: " + jogador.getNome() + " VS " + inimigo.getNome());

        // 2. LOOP DE BATALHA
        while (jogador.isEstaVivo() && inimigo.isEstaVivo()) {

            // Turno do Jogador
            System.out.println("\n-- Seu turno! --");
            System.out.println("Você atacou!");
            jogador.atacar(inimigo);


            // Verifica vitória
            if (!inimigo.isEstaVivo()) {
                System.out.println("Vencedor! O inimigo morreu.");
                break;
            }

            // Turno do Inimigo
            System.out.println("\n-- Turno do Inimigo! --");
            System.out.println("O inimigo atacou!");
            inimigo.atacar(jogador);

            // Verifica derrota
            if (!jogador.isEstaVivo()) {
                System.out.println("Derrota! Você morreu.");
                break; // Sai do loop (fim de jogo)
            }

            // Mostra a vida atual
            System.out.println("Sua vida: " + jogador.getVida() + " | Vida do inimigo: " + inimigo.getVida());
        }

        scanner.close();
    }
}