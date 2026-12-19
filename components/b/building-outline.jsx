import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mqk6xkhed.css';
import '../../css/w/wj28vfqzw.css';
import '../../css/e/e1m3h0b3s.css';
import '../../css/d/dy2sgccya.css';
import '../../css/i/iod7-tb8a.css';
import '../../css/c/cw4qerbfc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mqk6xkhed"/><path class="wj28vfqzw"/><path class="e1m3h0b3s"/><path class="dy2sgccya"/><path class="iod7-tb8a"/><path class="cw4qerbfc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:building-outline"} {...others} />);
}

export default Component;
