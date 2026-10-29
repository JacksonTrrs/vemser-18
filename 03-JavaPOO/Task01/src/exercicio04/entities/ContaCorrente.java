package exercicio04.entities;

public class ContaCorrente extends ContaBancaria {
    private double limiteChequeEspecial;

    public ContaCorrente() {
    }

    public ContaCorrente(String titular, int numeroConta, double saldo, double limiteChequeEspecial) {
        super(titular, numeroConta, saldo);
        this.limiteChequeEspecial = limiteChequeEspecial;
    }

    @Override
    public boolean sacar(double valor) {
        if (valor > 0) {
            if (getSaldo() >= valor) {
                return super.sacar(valor);
            } else {
                double valorDebito = valor - getSaldo();
                if (limiteChequeEspecial >= valorDebito) {
                    limiteChequeEspecial -= valorDebito;
                    return super.sacar(valor);
                } else {
                    return false; // Limite do cheque especial insuficiente
                }
            }
        }
        return false; // Valor inválido
    }

    public double getLimiteChequeEspecial() {
        return limiteChequeEspecial;
    }

    public void setLimiteChequeEspecial(double limiteChequeEspecial) {
        this.limiteChequeEspecial = limiteChequeEspecial;
    }
}