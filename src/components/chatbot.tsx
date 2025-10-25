'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { dialogflowBusSearch } from '@/ai/flows/dialogflow-bus-search';
import { useAuth } from './auth-provider';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { format } from 'date-fns';

type Message = {
  sender: 'bot' | 'user';
  text: string;
};

type Step = 'initial' | 'departure' | 'arrival' | 'date' | 'loading' | 'done';

type Query = {
  departureCity: string;
  arrivalCity: string;
  travelDate: string;
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'bot', text: 'Hello! How can I help you find a bus today?' },
  ]);
  const [step, setStep] = useState<Step>('initial');
  const [query, setQuery] = useState<Partial<Query>>({});
  const { user } = useAuth();
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addMessage = (sender: 'bot' | 'user', text: string) => {
    setMessages((prev) => [...prev, { sender, text }]);
  };

  const handleUserInput = async (input: string) => {
    addMessage('user', input);

    if (step === 'initial') {
      addMessage('bot', 'Great! Where are you departing from?');
      setStep('departure');
      return;
    }

    let nextStep: Step = step;
    let newQuery = { ...query };

    if (step === 'departure') {
      newQuery.departureCity = input;
      addMessage('bot', `Okay, from ${input}. Where are you heading to?`);
      nextStep = 'arrival';
    } else if (step === 'arrival') {
      newQuery.arrivalCity = input;
      addMessage('bot', `Got it, to ${input}. What date are you planning to travel? (e.g., YYYY-MM-DD or 'today')`);
      nextStep = 'date';
    } else if (step === 'date') {
        const travelDate = input.toLowerCase() === 'today' ? format(new Date(), 'yyyy-MM-dd') : input;
        newQuery.travelDate = travelDate;
        addMessage('bot', 'Perfect! Let me find the available bus schedules for you...');
        nextStep = 'loading';
    }
    
    setQuery(newQuery);
    setStep(nextStep);

    if (nextStep === 'loading' && newQuery.departureCity && newQuery.arrivalCity && newQuery.travelDate) {
        try {
            const result = await dialogflowBusSearch({
                departureCity: newQuery.departureCity,
                arrivalCity: newQuery.arrivalCity,
                travelDate: newQuery.travelDate,
            });
            addMessage('bot', result.busSchedules);
        } catch (error) {
            addMessage('bot', 'Sorry, I encountered an error while searching. Please try again.');
            console.error(error);
        } finally {
            setStep('done');
            setTimeout(() => {
                addMessage('bot', 'Can I help with another search?');
                setStep('initial');
                setQuery({});
            }, 1000);
        }
    }
  };

  const ChatMessage = ({ msg }: { msg: Message }) => {
    const isBot = msg.sender === 'bot';
    return (
      <div className={cn('flex items-end gap-2', isBot ? 'justify-start' : 'justify-end')}>
        {isBot && (
          <Avatar className="h-8 w-8">
            <AvatarFallback className='bg-primary text-primary-foreground'><Bot size={20} /></AvatarFallback>
          </Avatar>
        )}
        <div
          className={cn(
            'max-w-[75%] rounded-lg px-3 py-2 text-sm',
            isBot ? 'bg-muted' : 'bg-primary text-primary-foreground'
          )}
        >
          {msg.text}
        </div>
        {!isBot && user && (
            <Avatar className="h-8 w-8">
                <AvatarImage src={user.photoURL ?? ''} />
                <AvatarFallback>{user.displayName?.charAt(0)}</AvatarFallback>
            </Avatar>
        )}
      </div>
    );
  };
  
  return (
    <>
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 h-16 w-16 rounded-full shadow-lg"
        size="icon"
      >
        {isOpen ? <X size={30} /> : <Bot size={30} />}
        <span className="sr-only">Toggle Chatbot</span>
      </Button>

      {isOpen && (
        <Card className="fixed bottom-24 right-4 w-80 h-[500px] flex flex-col shadow-2xl animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Bot /> Bus Assistant
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto pr-2 space-y-4">
            {messages.map((msg, index) => (
              <ChatMessage key={index} msg={msg} />
            ))}
            <div ref={messagesEndRef} />
          </CardContent>
          <CardFooter>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const input = e.currentTarget.message.value;
                if (input.trim()) {
                  handleUserInput(input.trim());
                  e.currentTarget.message.value = '';
                }
              }}
              className="flex w-full items-center space-x-2"
            >
              <Input
                id="message"
                name="message"
                placeholder={step === 'loading' ? "Searching..." : "Type a message..."}
                autoComplete="off"
                disabled={step === 'loading'}
              />
              <Button type="submit" size="icon" disabled={step === 'loading'}>
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </CardFooter>
        </Card>
      )}
    </>
  );
};

export default Chatbot;
