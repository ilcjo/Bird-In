import * as React from 'react';
import {
    Tabs,
    Tab,
    Box,
    Typography,
    Button,
    styled,
    Grid,
    Card,
    CardContent,
    Divider,
    Chip
} from '@mui/material';

import DownloadIcon from '@mui/icons-material/Download';
import ImageIcon from '@mui/icons-material/Image';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PetsIcon from '@mui/icons-material/Pets';
import DescriptionIcon from '@mui/icons-material/Description';

const StyledTabs = styled(Tabs)(({ theme }) => ({
    backgroundColor: 'rgba(65, 99, 69, 0.55)',
    backdropFilter: 'blur(2px)',
    borderRadius: '10px 10px 0px 0px',
    width: '100%',
    '& .Mui-selected': {
        backgroundColor: theme.palette.custom.light,
        background: `
            linear-gradient(
                180deg,
                rgba(242,246,219,.38) 0%,
                rgba(65,99,69,.20) 100%
            )
        `,
    },
}));

const StyledTab = styled(Tab)({
    minWidth: 'auto',
    textTransform: 'none',
    color: '#ccd6cc',
    '&.Mui-selected .MuiTypography-root': {
        color: '#C1C700',
    },
});

const rangos = [
    {
        id: 'AH',
        titulo: 'A - H',
        cantidad: '≈ 650 aves',
        tiempo: '30 - 60 segundos'
    },
    {
        id: 'IP',
        titulo: 'I - P',
        cantidad: '≈ 650 aves',
        tiempo: '30 - 60 segundos'
    },
    {
        id: 'QZ',
        titulo: 'Q - Z',
        cantidad: '≈ 650 aves',
        tiempo: '30 - 60 segundos'
    }
];

export const Descargas = ({ handleDownload, handleFoto }) => {

    const [subTab, setSubTab] = React.useState(0);

    return (

        <Box
            sx={{
                width: '98%',
                margin: '0 auto',
                minWidth: '1200px',
                background: `
                linear-gradient(
                    180deg,
                    rgba(242,246,219,.14) 0%,
                    rgba(65,99,69,.75) 50%,
                    rgba(65,99,69,.42) 100%
                )`,
                borderRadius: '15px'
            }}
        >

            <StyledTabs
                value={subTab}
                onChange={(e, value) => setSubTab(value)}
            >
                <StyledTab
                    label={<Typography variant="h4">Excel completo</Typography>}
                />

                <StyledTab
                    label={<Typography variant="h4">Excel con Fotografías</Typography>}
                />
            </StyledTabs>

            <Box sx={{ p: 5 }}>

                {/*======================
                        EXCEL NORMAL
                =======================*/}

                {subTab === 0 && (

                    <Card
                        sx={{
                            maxWidth: 400,
                            margin: 'auto',
                            borderRadius: 4,
                            background:
                                'linear-gradient(to bottom, rgba(255,255,255,.05), rgba(0,0,0,.15))'
                        }}
                    >

                        <CardContent>

                            <>
                                <Typography
                                    variant="h4"
                                    color="primary.light"
                                    gutterBottom
                                >
                                    Exportación completa
                                </Typography>

                                <Divider sx={{ mb: 3 }} />

                                <Typography
                                    variant="h6"
                                    color="white"
                                    sx={{ mb: 2 }}
                                >
                                    Descarga toda la información de las aves sin incluir fotografías.
                                </Typography>

                            </>
                            <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>

                                <Chip
                                    icon={<DescriptionIcon />}
                                    label="Información completa"
                                    color="success"
                                />

                                <Chip
                                    icon={<AccessTimeIcon />}
                                    label="5 - 10 segundos"
                                    color="info"
                                />

                            </Box>

                            <Button
                                variant="contained"
                                size="large"
                                startIcon={<DownloadIcon />}
                                onClick={handleDownload}
                            >
                                Descargar Excel
                            </Button>

                        </CardContent>

                    </Card>

                )}

                {/*======================
                     EXCEL CON FOTOS
                =======================*/}

                {subTab === 1 && (

                    <>

                        <Typography
                            variant="h4"
                            color="primary.light"
                            align="center"
                            gutterBottom
                        >
                            Excel con Fotografías
                        </Typography>

                        <Typography
                            variant="h6"
                            color="white"
                            align="center"
                            sx={{
                                mb: 5,
                                maxWidth: 900,
                                margin: '0 auto 40px auto'
                            }}
                        >
                            Las fotografías incrementan el tiempo de generación del archivo.
                            Para ofrecer una descarga mucho más rápida y estable,
                            el contenido se encuentra dividido en tres rangos alfabéticos.
                        </Typography>

                        <Grid
                            container
                            spacing={4}
                            justifyContent="center"
                        >

                            {rangos.map((rango) => (

                                <Grid item key={rango.id}>

                                    <Card
                                        sx={{
                                            width: 340,
                                            borderRadius: 4,
                                            background:
                                                'linear-gradient(to bottom, rgba(255,255,255,.05), rgba(0,0,0,.15))',
                                            transition: '.25s',
                                            '&:hover': {
                                                transform: 'translateY(-6px)',
                                                boxShadow: 10
                                            }
                                        }}
                                    >

                                        <CardContent>

                                            <Typography
                                                variant="h3"
                                                color="primary.light"
                                                gutterBottom
                                            >
                                                {rango.titulo}
                                            </Typography>

                                            <Divider sx={{ mb: 3 }} />

                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    mb: 2
                                                }}
                                            >
                                                <PetsIcon color="success" />

                                                <Typography
                                                    color="white"
                                                    sx={{ ml: 1 }}
                                                >
                                                    {rango.cantidad}
                                                </Typography>

                                            </Box>

                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    mb: 2
                                                }}
                                            >
                                                <ImageIcon color="warning" />

                                                <Typography
                                                    color="white"
                                                    sx={{ ml: 1 }}
                                                >
                                                    Incluye fotografías
                                                </Typography>

                                            </Box>

                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    mb: 3
                                                }}
                                            >
                                                <AccessTimeIcon color="info" />

                                                <Typography
                                                    color="white"
                                                    sx={{ ml: 1 }}
                                                >
                                                    Tiempo estimado:
                                                    <br />
                                                    {rango.tiempo}
                                                </Typography>

                                            </Box>

                                            <Chip
                                                label="⚡ Optimizado"
                                                color="success"
                                                sx={{ mb: 3 }}
                                            />

                                            <Button
                                                fullWidth
                                                variant="contained"
                                                size="large"
                                                startIcon={<DownloadIcon />}
                                                onClick={() => handleFoto(rango.id)}
                                            >
                                                Descargar
                                            </Button>

                                        </CardContent>

                                    </Card>

                                </Grid>

                            ))}

                        </Grid>

                    </>

                )}

            </Box>

        </Box>

    );

};