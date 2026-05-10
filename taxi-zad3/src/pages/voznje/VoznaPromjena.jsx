import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import VozneService from "../../services/voznje/VozneService"
import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"

export default function VoznaPromjena(){

    const navigate = useNavigate()
    const params = useParams()
    const [voznja, setVoznja] = useState({})

    useEffect(()=>{
        ucitajVoznju()
    },[])

    async function ucitajVoznju() {
        await VozneService.getBySifra(params.sifra).then((odgovor)=>{
            const v = odgovor.data
            setVoznja({
                ...v,
                vrijemePocetka: v.vrijemePocetka?.substring(0, 16) ?? '',
                vrijemeZavrsetka: v.vrijemeZavrsetka?.substring(0, 16) ?? ''
            })
        })
    }

    async function promjeni(voznja) {
        await VozneService.promjeni(params.sifra, voznja).then(()=>{
            navigate(RouteNames.VOZNJE)
        })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const podaci = new FormData(e.target)
        promjeni({
            klijent: podaci.get('klijent'),
            adresaPolazista: podaci.get('adresaPolazista'),
            adresaOdredista: podaci.get('adresaOdredista'),
            cijena: parseFloat(podaci.get('cijena')),
            vrijemePocetka: podaci.get('vrijemePocetka') ? new Date(podaci.get('vrijemePocetka')).toISOString() : null,
            vrijemeZavrsetka: podaci.get('vrijemeZavrsetka') ? new Date(podaci.get('vrijemeZavrsetka')).toISOString() : null
        })
    }

    return(
        <>
            <h3>Promjena vožnje</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="klijent">
                    <Form.Label>Klijent</Form.Label>
                    <Form.Control type="text" name="klijent" required
                    defaultValue={voznja.klijent}/>
                </Form.Group>

                <Form.Group controlId="adresaPolazista">
                    <Form.Label>Adresa polazišta</Form.Label>
                    <Form.Control type="text" name="adresaPolazista"
                    defaultValue={voznja.adresaPolazista}/>
                </Form.Group>

                <Form.Group controlId="adresaOdredista">
                    <Form.Label>Adresa odredišta</Form.Label>
                    <Form.Control type="text" name="adresaOdredista"
                    defaultValue={voznja.adresaOdredista}/>
                </Form.Group>

                <Form.Group controlId="cijena">
                    <Form.Label>Cijena (€)</Form.Label>
                    <Form.Control type="number" name="cijena" min="0" step="0.01"
                    defaultValue={voznja.cijena}/>
                </Form.Group>

                <Form.Group controlId="vrijemePocetka">
                    <Form.Label>Vrijeme polaska</Form.Label>
                    <Form.Control type="datetime-local" name="vrijemePocetka"
                    defaultValue={voznja.vrijemePocetka}/>
                </Form.Group>

                <Form.Group controlId="vrijemeZavrsetka">
                    <Form.Label>Vrijeme završetka</Form.Label>
                    <Form.Control type="datetime-local" name="vrijemeZavrsetka"
                    defaultValue={voznja.vrijemeZavrsetka}/>
                </Form.Group>

                <Row className="mt-4">
                    <Col>
                        <Link to={RouteNames.VOZNJE} className="btn btn-danger">
                            Odustani
                        </Link>
                    </Col>
                    <Col>
                        <Button type="submit" variant="success">
                            Promjeni vožnju
                        </Button>
                    </Col>
                </Row>
            </Form>
        </>
    )
}
