import { useEffect, useState } from "react"
import VozneService from "../../services/voznje/VozneService"
import { Button, Table } from "react-bootstrap"
import { GrValidate } from "react-icons/gr"
import { Link, useNavigate } from "react-router-dom"
import { RouteNames } from "../../constants"

export default function VoznePregled(){

    const navigate = useNavigate()
    const [voznje, setVoznje] = useState([])

    useEffect(()=>{
        ucitajVoznje()
    },[])

    async function ucitajVoznje() {
        await VozneService.get().then((odgovor)=>{
            setVoznje(odgovor.data)
        })
    }

    return(
        <>
        <Link to={RouteNames.VOZNJE_NOVA}
        className="btn btn-success w-100 my-3">
            Dodaj novu vožnju
        </Link>
        <Table striped bordered hover>
            <thead>
                <tr>
                    <th>Klijent</th>
                    <th>Polazište</th>
                    <th>Odredište</th>
                    <th>Cijena (€)</th>
                    <th>Vrijeme polaska</th>
                    <th>Vrijeme završetka</th>
                    <th>Status</th>
                    <th>Akcija</th>
                </tr>
            </thead>
            <tbody>
                {voznje && voznje.map((voznja)=>(
                    <tr key={voznja.sifra}>
                        <td>{voznja.klijent}</td>
                        <td>{voznja.adresaPolazista}</td>
                        <td>{voznja.adresaOdredista}</td>
                        <td>{voznja.cijena.toFixed(2)}</td>
                        <td>{voznja.vrijemePocetka?.replace('T', ' ').substring(0, 16)}</td>
                        <td>{voznja.vrijemeZavrsetka?.replace('T', ' ').substring(0, 16) ?? '—'}</td>
                        <td style={{textAlign: 'center'}}>
                            <GrValidate
                            size={25}
                            color={voznja.vrijemeZavrsetka ? 'green' : 'red'}
                            />
                        </td>
                        <td>
                            <Button onClick={()=>{navigate(`/voznje/${voznja.sifra}`)}}>
                                Promjeni
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
        </>
    )
}
