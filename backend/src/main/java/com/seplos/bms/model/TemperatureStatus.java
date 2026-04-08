package com.seplos.bms.model;

/**
 * Statut des capteurs de température
 * Représente les états d'alarme de température pour chaque capteur
 */
public class TemperatureStatus {
    // États de sous-température par capteur (1-8)
    private Boolean temp1Under;
    private Boolean temp2Under;
    private Boolean temp3Under;
    private Boolean temp4Under;
    private Boolean temp5Under;
    private Boolean temp6Under;
    private Boolean temp7Under;
    private Boolean temp8Under;
    
    // États de sur-température par capteur (1-8)
    private Boolean temp1Over;
    private Boolean temp2Over;
    private Boolean temp3Over;
    private Boolean temp4Over;
    private Boolean temp5Over;
    private Boolean temp6Over;
    private Boolean temp7Over;
    private Boolean temp8Over;

    public TemperatureStatus() {}

    // Getters et Setters pour Under
    public Boolean getTemp1Under() { return temp1Under; }
    public void setTemp1Under(Boolean temp1Under) { this.temp1Under = temp1Under; }

    public Boolean getTemp2Under() { return temp2Under; }
    public void setTemp2Under(Boolean temp2Under) { this.temp2Under = temp2Under; }

    public Boolean getTemp3Under() { return temp3Under; }
    public void setTemp3Under(Boolean temp3Under) { this.temp3Under = temp3Under; }

    public Boolean getTemp4Under() { return temp4Under; }
    public void setTemp4Under(Boolean temp4Under) { this.temp4Under = temp4Under; }

    public Boolean getTemp5Under() { return temp5Under; }
    public void setTemp5Under(Boolean temp5Under) { this.temp5Under = temp5Under; }

    public Boolean getTemp6Under() { return temp6Under; }
    public void setTemp6Under(Boolean temp6Under) { this.temp6Under = temp6Under; }

    public Boolean getTemp7Under() { return temp7Under; }
    public void setTemp7Under(Boolean temp7Under) { this.temp7Under = temp7Under; }

    public Boolean getTemp8Under() { return temp8Under; }
    public void setTemp8Under(Boolean temp8Under) { this.temp8Under = temp8Under; }

    // Getters et Setters pour Over
    public Boolean getTemp1Over() { return temp1Over; }
    public void setTemp1Over(Boolean temp1Over) { this.temp1Over = temp1Over; }

    public Boolean getTemp2Over() { return temp2Over; }
    public void setTemp2Over(Boolean temp2Over) { this.temp2Over = temp2Over; }

    public Boolean getTemp3Over() { return temp3Over; }
    public void setTemp3Over(Boolean temp3Over) { this.temp3Over = temp3Over; }

    public Boolean getTemp4Over() { return temp4Over; }
    public void setTemp4Over(Boolean temp4Over) { this.temp4Over = temp4Over; }

    public Boolean getTemp5Over() { return temp5Over; }
    public void setTemp5Over(Boolean temp5Over) { this.temp5Over = temp5Over; }

    public Boolean getTemp6Over() { return temp6Over; }
    public void setTemp6Over(Boolean temp6Over) { this.temp6Over = temp6Over; }

    public Boolean getTemp7Over() { return temp7Over; }
    public void setTemp7Over(Boolean temp7Over) { this.temp7Over = temp7Over; }

    public Boolean getTemp8Over() { return temp8Over; }
    public void setTemp8Over(Boolean temp8Over) { this.temp8Over = temp8Over; }
}
