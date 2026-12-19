import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pn9d1jbtx.css';
import '../../css/m/mkrpvyb_o.css';
import '../../css/n/n95ae45lq.css';
import '../../css/l/lzwnn5fmy.css';
import '../../css/p/pw-e5zb0c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pn9d1jbtx"/><path class="mkrpvyb_o"/><path class="n95ae45lq"/><path class="lzwnn5fmy"/><path class="pw-e5zb0c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-3-broken"} {...others} />);
}

export default Component;
