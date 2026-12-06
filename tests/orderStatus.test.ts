import TelentirClient from '@silyze/telentir-sdk';
import { getOrderStatus } from '../src/index';

jest.mock('@silyze/telentir-sdk', () => {
    return {
        __esModule: true,
        default: jest.fn().mockImplementation(() => {
            return {
                getOrderStatus: jest.fn(),
            };
        }),
    };
});

describe('getOrderStatus', () => {
    const mockGetOrderStatus = (TelentirClient as any).mock.instances[0].getOrderStatus;

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should fetch order status successfully', async () => {
        mockGetOrderStatus.mockResolvedValueOnce({ status: 'shipped' });

        const consoleSpy = jest.spyOn(console, 'log');

        await getOrderStatus('12345');
        expect(consoleSpy).toHaveBeenCalledWith('Order Status for 12345:', { status: 'shipped' });
    });

    it('should handle errors', async () => {
        mockGetOrderStatus.mockRejectedValueOnce(new Error('Network Error'));

        const consoleSpy = jest.spyOn(console, 'error');

        await getOrderStatus('12345');
        expect(consoleSpy).toHaveBeenCalledWith('Error retrieving order status:', expect.any(Error));
    });
});