import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/k/kn4rbruun.css';
import '../../css/a/a52pvugiu.css';
import '../../css/u/uifib8p2h.css';
import '../../css/o/oqmqc2p2q.css';
import '../../css/s/ss1lpq-5z.css';
import '../../css/s/ssrpirskx.css';
import '../../css/w/wao5wvb-x.css';
import '../../css/b/bju1o9b2x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="kn4rbruun wm-shadow"/><path class="a52pvugiu wm-s"/><path class="uifib8p2h wm-shadow"/><path class="oqmqc2p2q"/><path class="ss1lpq-5z"/><path class="ssrpirskx wm-s"/><path class="wao5wvb-x wm-s"/><path class="bju1o9b2x wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:kite"} {...others} />);
}

export default Component;
