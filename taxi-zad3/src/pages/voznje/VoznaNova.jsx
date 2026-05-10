import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"
import { Link, useNavigate } from "react-router-dom"
import VozneService from "../../services/voznje/VozneService"

export default function VoznaNova(){

    const navigate = useNavigate()

    async function dodaj(voznja){
        await VozneService.dodaj(voznja).then(()=>{
            navigate(RouteNames.VOZNJE)
        })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const podaci = new FormData(e.target)
        dodaj({
            klijent: podaci.get('klijent'),
            adresaPolazista: podaci.get('adresaPolazista'),
            adresaOdredista: podaci.get('adresaOdredista'),
            cijena: parseFloat(podaci.get('cijena')),
            vrijemePocetka: podaci.get('vrijemePocetka') ? new Date(podaci.get('vrijemePocetka')).toISOString() : null,
            vrijemeZavrsetka: podaci.get('vrijemeZavrsetka') ? new Date(podaci.get('vrijemeZavrsetka')).toISOString() : null
        })
    }

    return (
        <>
            <h3>Unos nove vožnje</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="klijent">
                    <Form.Label>Klijent</Form.Label>
                    <Form.Control type="text" name="klijent" required />
                </Form.Group>

                <Form.Group controlId="adresaPolazista">
                    <Form.Label>Adresa polazišta</Form.Label>
                    <Form.Control type="text" name="adresaPolazista" />
                </Form.Group>

                <Form.Group controlId="adresaOdredista">
                    <Form.Label>Adresa odredišta</Form.Label>
                    <Form.Control type="text" name="adresaOdredista" />
                </Form.Group>

                <Form.Group controlId="cijena">
                    <Form.Label>Cijena (€)</Form.Label>
                    <Form.Control type="number" name="cijena" min="0" step="0.01" />
                </Form.Group>

                <Form.Group controlId="vrijemePocetka">
                    <Form.Label>Vrijeme polaska</Form.Label>
                    <Form.Control type="datetime-local" name="vrijemePocetka" />
                </Form.Group>

                <Form.Group controlId="vrijemeZavrsetka">
                    <Form.Label>Vrijeme završetka</Form.Label>
                    <Form.Control type="datetime-local" name="vrijemeZavrsetka" />
                </Form.Group>

                <Row className="mt-4">
                    <Col>
                        <Link to={RouteNames.VOZNJE} className="btn btn-danger">
                            Odustani
                        </Link>
                    </Col>
                    <Col>
                        <Button type="submit" variant="success">
                            Dodaj vožnju
                        </Button>
                    </Col>
                </Row>
            </Form>
        </>
    )
}
