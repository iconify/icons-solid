import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/k/k6k1iqq5x.css';
import '../../css/s/sc-nbabar.css';
import '../../css/n/nnvt5hwvn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path clip-rule="evenodd" class="k6k1iqq5x"/></g><path class="sc-nbabar"/><path class="nnvt5hwvn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:snapchat-duotone"} {...others} />);
}

export default Component;
