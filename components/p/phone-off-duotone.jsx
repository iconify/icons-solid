import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nowpqbvqj.css';
import '../../css/i/i15_i7cja.css';
import '../../css/z/zp77a9bri.css';
import '../../css/s/siq-obbpx.css';
import '../../css/u/uwo_1614e.css';
import '../../css/l/lq81h7l0p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nowpqbvqj"/><path class="i15_i7cja"/><path class="zp77a9bri"/><path class="siq-obbpx"/><path class="uwo_1614e"/><path class="lq81h7l0p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:phone-off-duotone"} {...others} />);
}

export default Component;
