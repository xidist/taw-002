# Audio-Reactive Neurons

![Avocado-green dendrites, a walnut-brown axon, and burnt-orange axon terminals](preview.jpg)

A 720p TouchDesigner visual with a neuron close-up and a synapse network. The [Day 26 palette](../day-26-cosine-palette/README.md) carries through in the avocado green, mustard, and burnt orange. The axon rests in walnut brown and brightens toward mustard as the mids rise.

## Open the project

Open [audio-reactive-neurons.toe](audio-reactive-neurons.toe) in TouchDesigner 2025.32820. Choose your recording device in `live_input`. In `audio_controls`, use **Neuron View** to switch between **Dendrites and Axon Terminals** and **Synapses**, and **Sensitivity** to set the response to your input.

Bass swells the cell bodies, mids brighten the dendrite and axon signals, and highs light up terminals and synapses. `projector_out` sends the 1280 × 720 image to the Perform window.

The project contains the pixel shader. The editable copy is [neurons.frag](neurons.frag). See the [changelog](CHANGELOG.md) for this checkpoint.
