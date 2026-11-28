import sys,json,torch
from diffusers import AutoPipelineForText2Image
torch.set_num_threads(4)
pipe=AutoPipelineForText2Image.from_pretrained("stabilityai/sdxl-turbo",torch_dtype=torch.bfloat16,variant="fp16")
jobs=json.load(open(sys.argv[1]))
for j in jobs:
    img=pipe(prompt=j["p"],negative_prompt=None,num_inference_steps=4,guidance_scale=0.0,width=j.get("w",512),height=j.get("h",896),generator=torch.Generator().manual_seed(j["s"])).images[0]
    img.save(j["o"]); print("ok",j["o"],flush=True)
