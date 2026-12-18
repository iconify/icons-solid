import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xy30-cc7s.css';
import '../../css/g/guuf6obrf.css';
import '../../css/p/pc_dvkbde.css';
import '../../css/v/vf-ivx0hn.css';
import '../../css/s/scue30bfp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xy30-cc7s"/><path class="guuf6obrf"/><path class="pc_dvkbde"/><path class="vf-ivx0hn"/><path class="scue30bfp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ladybug"} {...others} />);
}

export default Component;
