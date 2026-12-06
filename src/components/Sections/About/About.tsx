import { Container, Box, Grid } from '@mui/material';
import Image from 'next/image'
import Typography from '@mui/material/Typography';
import ReadMore from '../ReadMore/ReadMore';
import { ColorModeContext } from '../../../../pages/_app';
import { useContext } from 'react';

const About = () => {
    const colorMode = useContext(ColorModeContext);
    
    return (
        <Container
            id='about'
            maxWidth='lg'
            sx={{
                margin: '0 auto',
                py: '6em',
            }}
        >
            <Grid
                container
                sx={{
                    justifyContent: {
                        sm: 'center',
                        md: 'space-between'
                    }
                }}
            >
                {/* Imagen */}
                <Grid item xs={12} sm={12} md={4} lg={5}>
                    <Box
                        sx={{
                            maxWidth: '400px',
                            width: '100%',
                            height: '450px',
                            margin: '0 auto',
                            boxShadow: {
                                xs: '-.5em 1.5em 0px #0092ff',
                                sm: '-1.5em 1.5em 0px #0092ff'
                            },
                            position: 'relative'
                        }}
                    >
                        <Box
                            sx={{
                                width: '100px',
                                height: '100px',
                                zIndex: '0',
                                position: 'absolute',
                                right: {
                                    xs: '-4%',
                                    sm: '90%'
                                },
                                bottom: {
                                    xs: '-5%',
                                    sm: '-10%'
                                },
                                background: 'transparent',
                                backgroundImage: colorMode.mode === 'dark'
                                    ? 'radial-gradient(white 2px, transparent 0)'
                                    : 'radial-gradient(black 2px, transparent 0)',
                                backgroundSize: '15px 13px'
                            }}
                        ></Box>
                        <Image
                            alt='Francisco Javier Castillo Barrios'
                            className='img1'
                            layout='fill'
                            src={`/img/f36f9423.jpg`}
                        />
                    </Box>
                </Grid>

                {/* Texto */}
                <Grid item xs={12} sm={12} md={7.5} lg={7}>
                    <Box sx={{ pb: '.5em' }}>
                        <Typography
                            variant='h1'
                            sx={{
                                fontSize: {
                                    xs: '2.2em',
                                    sm: '2.5em',
                                    md: '3em'
                                },
                                py: '.5em',
                                pt: {
                                    xs: '1.8em',
                                    md: 0,
                                }
                            }}
                            fontWeight='600'
                        >
                            Sobre mí, soy Francisco Javier Castillo Barrios
                        </Typography>

                        <Typography
                            variant='h2'
                            sx={{
                                maxWidth: '570px',
                                fontSize: {
                                    xs: '.8em',
                                    sm: '1em'
                                },
                                textAlign: 'justify',
                            }}
                        >
                            Ingeniero de Sistemas con más de 8 años en tecnología: cerca de 3 años y medio como desarrollador y más de 4 en liderazgo técnico de células de desarrollo, arquitectura de soluciones y operación DevOps. Trabajo con Python (FastAPI, Django), Node.js (NestJS, Express), PHP (Laravel) y Java (Spring Boot) en el backend, y con Angular, React, React Native, Vue y Next.js en el frontend. Certificado Microsoft Azure Administrator Associate (AZ-104), despliego en Azure, AWS y GCP, en Kubernetes y con Docker, sobre SQL Server, Azure SQL, PostgreSQL, MongoDB y Redis.
                        </Typography>

                        <Typography
                            variant='h2'
                            sx={{
                                maxWidth: '570px',
                                fontSize: {
                                    xs: '.8em',
                                    sm: '1em'
                                },
                                textAlign: 'justify',
                                py: '.5em'
                            }}
                        >
                            Recientemente fui Líder de Servicios Smart OPS en E-Global (2026), a cargo del equipo de desarrollo y QA, del gobierno de Azure DevOps (políticas de ramas, revisión de PRs, SAST/DAST) y de la arquitectura de NOVA, un asistente de mesa de ayuda con IA multi-tenant (FastAPI, bot de Teams en NestJS, Angular, PostgreSQL + pgvector, Entra ID), desplegado con Azure Pipelines en Kubernetes y en GCP. En paralelo fui DevOps Engineer en Grupo Formarte (AWS, k3s, Docker). Antes, como Líder Técnico Full Stack & DevOps Architect en Pivvot Consulting (2025–2026), dirigí plataformas como Flotu (movilidad, apps en Google Play y App Store), QuickGrowth (SaaS con IA), MAPOH (gestión educativa) y FOM (operaciones de campo).
                        </Typography>

                        <Typography
                            variant='h2'
                            sx={{
                                maxWidth: '570px',
                                fontSize: {
                                    xs: '.8em',
                                    sm: '1em'
                                },
                                textAlign: 'justify',
                            }}
                        >
                            En Infomedia Service ingresé como Ingeniero de I&D y, por desempeño, asumí el liderazgo de células de desarrollo y la gestión de proyectos, con Docker y CI/CD en Azure DevOps. Empecé como desarrollador en la Fundación Social GESAREY, construyendo sistemas de gestión, backoffice y comercio electrónico.
                        </Typography>

                        <Typography
                            variant='h2'
                            sx={{
                                maxWidth: '570px',
                                fontSize: {
                                    xs: '.8em',
                                    sm: '1em'
                                },
                                textAlign: 'justify',
                            }}
                        >
                            Estoy familiarizado con metodologías ágiles (Scrum)
                            <ReadMore>
                                , y herramientas modernas como Azure DevOps, GitHub Actions, Kubernetes, Docker y Git. Como profesional proactivo, ético y orientado a objetivos, estoy comprometido con la implementación de soluciones innovadoras en el ámbito tecnológico. Constantemente aprendo nuevas tecnologías y mejores prácticas para entregar software de alta calidad que satisfaga las necesidades de los clientes.
                            </ReadMore>
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
        </Container>
    );
}

export default About;
