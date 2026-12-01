import React, { Component } from 'react';

export class OrderCancellationHandler {
    private orderPlacementTime: number;

    constructor(orderPlacementTime: number) {
        this.orderPlacementTime = orderPlacementTime;
    }

    async cancelOrder(orderId: string): Promise<void> {
        const currentTime = Date.now();
        const elapsedTime = (currentTime - this.orderPlacementTime) / 1000; // in seconds

        if (elapsedTime > 300) {
            throw new Error('Cancellation period has expired.');
        }

        await this.updateOrderStatus(orderId, 'canceled');
    }

    async updateOrderStatus(orderId: string, status: string): Promise<void> {
        // Implementation to update the order status in the database or state management.
        console.log(`Updated order ${orderId} status to ${status}`);
    }
}

interface CountdownProps {
    onCancel: () => void;
}

interface CountdownState {
    timeRemaining: number;
}

export class CancellationCountdown extends Component<CountdownProps, CountdownState> {
    private intervalId: NodeJS.Timeout | null = null;

    constructor(props: CountdownProps) {
        super(props);
        this.state = { timeRemaining: 300 }; // 5 minutes in seconds
    }

    componentDidMount() {
        this.intervalId = setInterval(() => {
            this.setState((prevState) => ({
                timeRemaining: prevState.timeRemaining - 1
            }), () => {
                if (this.state.timeRemaining <= 0) {
                    clearInterval(this.intervalId!);
                    this.props.onCancel();
                }
            });
        }, 1000);
    }

    componentWillUnmount() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
        }
    }

    render(): JSX.Element {
        return <div>Time remaining for cancellation: {this.state.timeRemaining} seconds</div>;
    }
}

interface CancellationConfirmationProps {
    orderId: string;
    onConfirmation: (orderId: string) => void;
}

export const CancellationConfirmation: React.FC<CancellationConfirmationProps> = ({ orderId, onConfirmation }) => {
    const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
    const [confirmationMessage, setConfirmationMessage] = React.useState<string | null>(null);
    const cancellationHandler = new OrderCancellationHandler(Date.now());

    const handleCancel = async () => {
        try {
            await cancellationHandler.cancelOrder(orderId);
            onConfirmation(orderId);
            setConfirmationMessage('Cancellation successful!'); // Added confirmation message
        } catch (error) {
            console.error('Cancellation failed:', error);
            setErrorMessage('Cancellation period has expired. Please try again later.');
        }
    };

    return (
        <> 
            <button onClick={handleCancel}>Confirm Cancellation</button> 
            {errorMessage && <div>{errorMessage}</div>} 
            {confirmationMessage && <div>{confirmationMessage}</div>} {/* Display confirmation message */}
        </>
    );
};
