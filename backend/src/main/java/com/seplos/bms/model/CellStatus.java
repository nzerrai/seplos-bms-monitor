package com.seplos.bms.model;

/**
 * Statut des cellules individuelles
 * Représente les états d'alarme et d'équilibrage pour chaque cellule
 */
public class CellStatus {
    // États de sous-tension par cellule (1-16)
    private Boolean cell1Under;
    private Boolean cell2Under;
    private Boolean cell3Under;
    private Boolean cell4Under;
    private Boolean cell5Under;
    private Boolean cell6Under;
    private Boolean cell7Under;
    private Boolean cell8Under;
    private Boolean cell9Under;
    private Boolean cell10Under;
    private Boolean cell11Under;
    private Boolean cell12Under;
    private Boolean cell13Under;
    private Boolean cell14Under;
    private Boolean cell15Under;
    private Boolean cell16Under;
    
    // États de surtension par cellule (1-16)
    private Boolean cell1Over;
    private Boolean cell2Over;
    private Boolean cell3Over;
    private Boolean cell4Over;
    private Boolean cell5Over;
    private Boolean cell6Over;
    private Boolean cell7Over;
    private Boolean cell8Over;
    private Boolean cell9Over;
    private Boolean cell10Over;
    private Boolean cell11Over;
    private Boolean cell12Over;
    private Boolean cell13Over;
    private Boolean cell14Over;
    private Boolean cell15Over;
    private Boolean cell16Over;
    
    // États d'équilibrage par cellule (1-16)
    private Boolean cell1Equalization;
    private Boolean cell2Equalization;
    private Boolean cell3Equalization;
    private Boolean cell4Equalization;
    private Boolean cell5Equalization;
    private Boolean cell6Equalization;
    private Boolean cell7Equalization;
    private Boolean cell8Equalization;
    private Boolean cell9Equalization;
    private Boolean cell10Equalization;
    private Boolean cell11Equalization;
    private Boolean cell12Equalization;
    private Boolean cell13Equalization;
    private Boolean cell14Equalization;
    private Boolean cell15Equalization;
    private Boolean cell16Equalization;

    public CellStatus() {}

    // Getters et Setters
    public Boolean getCell1Under() { return cell1Under; }
    public void setCell1Under(Boolean cell1Under) { this.cell1Under = cell1Under; }

    public Boolean getCell2Under() { return cell2Under; }
    public void setCell2Under(Boolean cell2Under) { this.cell2Under = cell2Under; }

    public Boolean getCell3Under() { return cell3Under; }
    public void setCell3Under(Boolean cell3Under) { this.cell3Under = cell3Under; }

    public Boolean getCell4Under() { return cell4Under; }
    public void setCell4Under(Boolean cell4Under) { this.cell4Under = cell4Under; }

    public Boolean getCell5Under() { return cell5Under; }
    public void setCell5Under(Boolean cell5Under) { this.cell5Under = cell5Under; }

    public Boolean getCell6Under() { return cell6Under; }
    public void setCell6Under(Boolean cell6Under) { this.cell6Under = cell6Under; }

    public Boolean getCell7Under() { return cell7Under; }
    public void setCell7Under(Boolean cell7Under) { this.cell7Under = cell7Under; }

    public Boolean getCell8Under() { return cell8Under; }
    public void setCell8Under(Boolean cell8Under) { this.cell8Under = cell8Under; }

    public Boolean getCell9Under() { return cell9Under; }
    public void setCell9Under(Boolean cell9Under) { this.cell9Under = cell9Under; }

    public Boolean getCell10Under() { return cell10Under; }
    public void setCell10Under(Boolean cell10Under) { this.cell10Under = cell10Under; }

    public Boolean getCell11Under() { return cell11Under; }
    public void setCell11Under(Boolean cell11Under) { this.cell11Under = cell11Under; }

    public Boolean getCell12Under() { return cell12Under; }
    public void setCell12Under(Boolean cell12Under) { this.cell12Under = cell12Under; }

    public Boolean getCell13Under() { return cell13Under; }
    public void setCell13Under(Boolean cell13Under) { this.cell13Under = cell13Under; }

    public Boolean getCell14Under() { return cell14Under; }
    public void setCell14Under(Boolean cell14Under) { this.cell14Under = cell14Under; }

    public Boolean getCell15Under() { return cell15Under; }
    public void setCell15Under(Boolean cell15Under) { this.cell15Under = cell15Under; }

    public Boolean getCell16Under() { return cell16Under; }
    public void setCell16Under(Boolean cell16Under) { this.cell16Under = cell16Under; }

    // Getters et Setters pour Over
    public Boolean getCell1Over() { return cell1Over; }
    public void setCell1Over(Boolean cell1Over) { this.cell1Over = cell1Over; }

    public Boolean getCell2Over() { return cell2Over; }
    public void setCell2Over(Boolean cell2Over) { this.cell2Over = cell2Over; }

    public Boolean getCell3Over() { return cell3Over; }
    public void setCell3Over(Boolean cell3Over) { this.cell3Over = cell3Over; }

    public Boolean getCell4Over() { return cell4Over; }
    public void setCell4Over(Boolean cell4Over) { this.cell4Over = cell4Over; }

    public Boolean getCell5Over() { return cell5Over; }
    public void setCell5Over(Boolean cell5Over) { this.cell5Over = cell5Over; }

    public Boolean getCell6Over() { return cell6Over; }
    public void setCell6Over(Boolean cell6Over) { this.cell6Over = cell6Over; }

    public Boolean getCell7Over() { return cell7Over; }
    public void setCell7Over(Boolean cell7Over) { this.cell7Over = cell7Over; }

    public Boolean getCell8Over() { return cell8Over; }
    public void setCell8Over(Boolean cell8Over) { this.cell8Over = cell8Over; }

    public Boolean getCell9Over() { return cell9Over; }
    public void setCell9Over(Boolean cell9Over) { this.cell9Over = cell9Over; }

    public Boolean getCell10Over() { return cell10Over; }
    public void setCell10Over(Boolean cell10Over) { this.cell10Over = cell10Over; }

    public Boolean getCell11Over() { return cell11Over; }
    public void setCell11Over(Boolean cell11Over) { this.cell11Over = cell11Over; }

    public Boolean getCell12Over() { return cell12Over; }
    public void setCell12Over(Boolean cell12Over) { this.cell12Over = cell12Over; }

    public Boolean getCell13Over() { return cell13Over; }
    public void setCell13Over(Boolean cell13Over) { this.cell13Over = cell13Over; }

    public Boolean getCell14Over() { return cell14Over; }
    public void setCell14Over(Boolean cell14Over) { this.cell14Over = cell14Over; }

    public Boolean getCell15Over() { return cell15Over; }
    public void setCell15Over(Boolean cell15Over) { this.cell15Over = cell15Over; }

    public Boolean getCell16Over() { return cell16Over; }
    public void setCell16Over(Boolean cell16Over) { this.cell16Over = cell16Over; }

    // Getters et Setters pour Equalization
    public Boolean getCell1Equalization() { return cell1Equalization; }
    public void setCell1Equalization(Boolean cell1Equalization) { this.cell1Equalization = cell1Equalization; }

    public Boolean getCell2Equalization() { return cell2Equalization; }
    public void setCell2Equalization(Boolean cell2Equalization) { this.cell2Equalization = cell2Equalization; }

    public Boolean getCell3Equalization() { return cell3Equalization; }
    public void setCell3Equalization(Boolean cell3Equalization) { this.cell3Equalization = cell3Equalization; }

    public Boolean getCell4Equalization() { return cell4Equalization; }
    public void setCell4Equalization(Boolean cell4Equalization) { this.cell4Equalization = cell4Equalization; }

    public Boolean getCell5Equalization() { return cell5Equalization; }
    public void setCell5Equalization(Boolean cell5Equalization) { this.cell5Equalization = cell5Equalization; }

    public Boolean getCell6Equalization() { return cell6Equalization; }
    public void setCell6Equalization(Boolean cell6Equalization) { this.cell6Equalization = cell6Equalization; }

    public Boolean getCell7Equalization() { return cell7Equalization; }
    public void setCell7Equalization(Boolean cell7Equalization) { this.cell7Equalization = cell7Equalization; }

    public Boolean getCell8Equalization() { return cell8Equalization; }
    public void setCell8Equalization(Boolean cell8Equalization) { this.cell8Equalization = cell8Equalization; }

    public Boolean getCell9Equalization() { return cell9Equalization; }
    public void setCell9Equalization(Boolean cell9Equalization) { this.cell9Equalization = cell9Equalization; }

    public Boolean getCell10Equalization() { return cell10Equalization; }
    public void setCell10Equalization(Boolean cell10Equalization) { this.cell10Equalization = cell10Equalization; }

    public Boolean getCell11Equalization() { return cell11Equalization; }
    public void setCell11Equalization(Boolean cell11Equalization) { this.cell11Equalization = cell11Equalization; }

    public Boolean getCell12Equalization() { return cell12Equalization; }
    public void setCell12Equalization(Boolean cell12Equalization) { this.cell12Equalization = cell12Equalization; }

    public Boolean getCell13Equalization() { return cell13Equalization; }
    public void setCell13Equalization(Boolean cell13Equalization) { this.cell13Equalization = cell13Equalization; }

    public Boolean getCell14Equalization() { return cell14Equalization; }
    public void setCell14Equalization(Boolean cell14Equalization) { this.cell14Equalization = cell14Equalization; }

    public Boolean getCell15Equalization() { return cell15Equalization; }
    public void setCell15Equalization(Boolean cell15Equalization) { this.cell15Equalization = cell15Equalization; }

    public Boolean getCell16Equalization() { return cell16Equalization; }
    public void setCell16Equalization(Boolean cell16Equalization) { this.cell16Equalization = cell16Equalization; }
}
