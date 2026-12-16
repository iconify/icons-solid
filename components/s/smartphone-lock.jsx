import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wotizwi6y.css';
import '../../css/r/rf1n5-zgt.css';
import '../../css/x/x17lwebvn.css';
import '../../css/c/ccpjvsspi.css';
import '../../css/y/ynx8iob3k.css';
import '../../css/w/wb3c7x6fa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wotizwi6y"/><path class="rf1n5-zgt"/><path class="wm-shine x17lwebvn"/><path class="ccpjvsspi wm-k"/><path class="wm-a ynx8iob3k"/><path class="wb3c7x6fa wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:smartphone-lock"} {...others} />);
}

export default Component;
