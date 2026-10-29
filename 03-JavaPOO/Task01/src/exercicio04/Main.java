package exercicio04;

import exercicio04.entities.ContaCorrente;
import exercicio04.entities.ContaPoupanca;

public class Main {
    public static void main(String[] args) {
        System.out.println("=== TESTANDO CONTA CORRENTE ===");
        ContaCorrente cc = new ContaCorrente("João", 1001, 100.0, 100.0);

        System.out.printf("Saldo inicial: R$ %.2f | Limite: R$ %.2f%n", cc.getSaldo(), cc.getLimiteChequeEspecial());

        // Teste de saque usando cheque especial (saldo 100 + limite 100 = 200 disponível)
        System.out.println("\nTentando sacar R$ 150.00...");
        cc.sacar(150.0);
        System.out.printf("Saldo atual: R$ %.2f | Limite restante: R$ %.2f%n", cc.getSaldo(), cc.getLimiteChequeEspecial());

        // Teste de saque acima do limite disponível
        System.out.println("\nTentando sacar R$ 100.00...");
        cc.sacar(100.0);
        System.out.printf("Saldo atual: R$ %.2f | Limite restante: R$ %.2f%n", cc.getSaldo(), cc.getLimiteChequeEspecial());


        System.out.println("\n=== TESTANDO CONTA POUPANÇA ===");
        // Titular: Maria, Número: 2001, Saldo: 500.0
        ContaPoupanca cp = new ContaPoupanca("Maria", 2001, 500.0);

        System.out.printf("Saldo inicial: R$ %.2f%n", cp.getSaldo());

        // Rendimento de 5% (0.05)
        System.out.println("\nAplicando rendimento de 5%...");
        cp.renderRendimento(0.05);
        System.out.printf("Saldo após rendimento: R$ %.2f%n", cp.getSaldo());

        // Tentativa de saque maior que o saldo
        System.out.println("\nTentando sacar R$ 600.00...");
        cp.sacar(600.0);
        System.out.printf("Saldo atual: R$ %.2f%n", cp.getSaldo());
    }
}