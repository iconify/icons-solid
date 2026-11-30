import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/r/rbrbmobkz.css';
import '../../css/e/e4mo_8b_s.css';
import '../../css/t/tv4fe4zzl.css';
import '../../css/g/g0hyizb8x.css';
import '../../css/i/ilpzqptyd.css';
import '../../css/k/kuahnybwq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="rbrbmobkz"/><path class="e4mo_8b_s"/><path class="tv4fe4zzl"/><path class="g0hyizb8x"/><path class="ilpzqptyd"/><path class="kuahnybwq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:microscope-duotone"} {...others} />);
}

export default Component;
