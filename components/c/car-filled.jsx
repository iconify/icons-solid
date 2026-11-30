import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pci86x7zf.css';
import '../../css/f/fmk2lxb1f.css';
import '../../css/t/ty-eesixe.css';
import '../../css/t/toko__p3o.css';
import '../../css/a/aa258ussr.css';
import '../../css/i/i043-pphh.css';
import '../../css/k/kdybz_aht.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pci86x7zf"/><path class="fmk2lxb1f"/><path class="ty-eesixe"/><path class="toko__p3o"/><path class="aa258ussr"/><path class="i043-pphh"/><path class="kdybz_aht"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:car-filled"} {...others} />);
}

export default Component;
