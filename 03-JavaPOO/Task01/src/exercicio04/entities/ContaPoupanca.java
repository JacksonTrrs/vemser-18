package exercicio04.entities;

public class ContaPoupanca  extends ContaBancaria {

    public ContaPoupanca() {
    }

    public ContaPoupanca(String titular, int numeroConta, double saldo) {
        super(titular, numeroConta, saldo);
    }

    public boolean renderRendimento(double taxa) {
        if (taxa > 0) {
            double rendimento = getSaldo() * taxa;
            return depositar(rendimento);
        }
        return false;
    }

    @Override
    public boolean sacar(double valor) {
        if (valor > 0 && getSaldo() >= valor) {
            return super.sacar(valor);
        }
        return false;
    }
}
