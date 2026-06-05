import type { NextFunction, Request, Response } from 'express';

const randomTemperature = (min = 15, max = 30): number => {
  const value = Math.random() * (max - min) + min;

  return Math.round(value * 10) / 10;
};

export const getTemperature = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    let location = (req.query.location as string) ?? '';
    let sensorID =
      (req.params.id as string) ?? (req.query.sensorId as string) ?? '';

    if (location === '') {
      switch (sensorID) {
        case '1':
          location = 'Living Room';
          break;
        case '2':
          location = 'Bedroom';
          break;
        case '3':
          location = 'Kitchen';
          break;
        default:
          location = 'Unknown';
      }
    }

    if (sensorID === '') {
      switch (location) {
        case 'Living Room':
          sensorID = '1';
          break;
        case 'Bedroom':
          sensorID = '2';
          break;
        case 'Kitchen':
          sensorID = '3';
          break;
        default:
          sensorID = '0';
      }
    }

    res.status(200).json({
      value: randomTemperature(),
      unit: 'C',
      timestamp: new Date().toISOString(),
      location,
      status: 'active',
      sensor_id: sensorID,
      sensor_type: 'temperature',
      description: `Temperature reading for ${location}`,
    });
  } catch (err) {
    next(err);
  }
};
