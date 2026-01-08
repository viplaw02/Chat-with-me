import React from 'react';
import Message from './Message';
import useGetMessages from '../hooks/useGetMessages';
import { useSelector } from "react-redux";
import useGetRealTimeMessage from '../hooks/useGetRealTimeMessage';
import CryptoJS from 'crypto-js'; // Import crypto-js

const Messages = () => {
    useGetMessages();
    useGetRealTimeMessage();
    const { messages } = useSelector(store => store.message);

    // Decrypt the message function
    const decryptMessage = (encryptedMessage) => {
        const secretKey = 'your-secret-key'; // Use the same key as used for encryption
        try {
            const bytes = CryptoJS.AES.decrypt(encryptedMessage, secretKey);
            
            
            return bytes.toString(CryptoJS.enc.Utf8);
        } catch (error) {
            console.error('Error decrypting message:', error);
            return 'Error decrypting message';
        }
    };
  //  console.log("after decrypt: ",decryptMessage(messages[0]?.message));
    return (
        <div className='px-4 flex-1 overflow-auto'>
            {
                messages && messages.map((message) => {
                    
                    // Decrypt each message before rendering
                    const decryptedMessage = {
                        ...message,
                        content: decryptMessage(message?.message) // assuming message content is in `content` field
                    };
                    return (
                        <Message key={message._id} message={decryptedMessage} />
                    );
                })
            }
        </div>
    );
};

export default Messages;
