import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/q/qbpz77bub.css';
import '../../css/y/y1w7v1b4a.css';
import '../../css/o/oo7j11e9i.css';
import '../../css/p/pd0u0txrd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="qbpz77bub"/><path class="wm-shine y1w7v1b4a"/><path class="oo7j11e9i wm-k"/><path class="pd0u0txrd wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:puja-thali"} {...others} />);
}

export default Component;
