import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/r/rmha662jo.css';
import '../../css/g/gt9p9yb4z.css';
import '../../css/z/zydj4qkhf.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/h/h74_xxbhz.css';
import '../../css/s/sauh13-ln.css';
import '../../css/w/wsctirbvr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="rmha662jo"/><path class="gt9p9yb4z"/><path class="zydj4qkhf"/><path class="sxs-rfblv"/><path class="h74_xxbhz"/><path class="sauh13-ln"/><path class="wsctirbvr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:route-off-duotone"} {...others} />);
}

export default Component;
