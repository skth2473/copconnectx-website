"use client"

import type React from "react"

import { useState } from "react"
import { Mail, MapPin, Send, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    alert("Thank you for your message! We will get back to you within 24-48 hours.")
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">Contact Us</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Get in touch with our team to learn more about CopConnectX and schedule your personalized demo
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="card">
            <h2 className="text-3xl font-bold mb-8">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-3">
                  Name *
                </label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="bg-gray-700 border-gray-600 text-white h-12"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-3">
                  Email *
                </label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-gray-700 border-gray-600 text-white h-12"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-3">
                  Subject *
                </label>
                <Input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="bg-gray-700 border-gray-600 text-white h-12"
                  placeholder="Demo Request / General Inquiry / Partnership"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-3">
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="bg-gray-700 border-gray-600 text-white"
                  placeholder="Tell us about your requirements, questions, or how we can help..."
                />
              </div>

              <Button type="submit" className="w-full btn-primary h-14 text-lg">
                <Send className="w-5 h-5 mr-2" />
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="card">
              <div className="flex items-center mb-6">
                <Mail className="w-8 h-8 text-blue-400 mr-4" />
                <h3 className="text-2xl font-semibold">Email Us</h3>
              </div>
              <p className="text-gray-400 mb-4 text-lg">For demo requests, partnerships, or general inquiries</p>
              <a href="mailto:copconnectx@gmail.com" className="text-blue-400 hover:text-blue-300 font-medium text-lg">
                copconnectx@gmail.com
              </a>
            </div>

            <div className="card">
              <div className="flex items-center mb-6">
                <MapPin className="w-8 h-8 text-green-400 mr-4" />
                <h3 className="text-2xl font-semibold">Location</h3>
              </div>
              <p className="text-gray-400 text-lg">
                Based in India
                <br />
                Serving law enforcement agencies nationwide
              </p>
            </div>

            <div className="card">
              <div className="flex items-center mb-6">
                <Clock className="w-8 h-8 text-yellow-400 mr-4" />
                <h3 className="text-2xl font-semibold">Response Time</h3>
              </div>
              <p className="text-gray-400 mb-4 text-lg">
                We typically respond to inquiries within 24-48 hours during business days.
              </p>
              <p className="text-blue-400 font-medium">
                For urgent demo requests, please mention "URGENT" in your subject line.
              </p>
            </div>

            <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4">Ready for a Demo?</h3>
              <p className="text-gray-400 mb-6 text-lg leading-relaxed">
                Schedule a personalized demonstration of CopConnectX and see how it can transform your law enforcement
                operations with real-time dispatch and coordination capabilities.
              </p>
              <p className="text-sm text-gray-500">
                Demo sessions are available for verified law enforcement agencies and authorized personnel only.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
