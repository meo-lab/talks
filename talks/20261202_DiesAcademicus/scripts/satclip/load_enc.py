import torch, sys
sys.path.insert(0, '/tmp/claude-1000/-home-marc-projects/0e1516b2-2fb3-56f0-b57b-0d291d5cfc95/scratchpad/satclip/shim')
from satclip_le.location_encoder import get_neural_network, get_positional_encoding, LocationEncoder
def load(ckpt_path, device='cpu'):
    ckpt = torch.load(ckpt_path, map_location=device, weights_only=False)
    hp = ckpt['hyper_parameters']
    posenc = get_positional_encoding(hp['le_type'], hp['legendre_polys'], hp['harmonics_calculation'], hp['min_radius'], hp['max_radius'], hp['frequency_num'])
    nnet = get_neural_network(hp['pe_type'], posenc.embedding_dim, hp['embed_dim'], hp['capacity'], hp['num_hidden_layers'])
    sd = {k[k.index('nnet'):]: v for k, v in ckpt['state_dict'].items() if 'nnet' in k}
    enc = LocationEncoder(posenc, nnet).double(); enc.load_state_dict(sd); enc.eval()
    return enc, hp
