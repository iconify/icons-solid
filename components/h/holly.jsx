import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jwaq43bfq.css';
import '../../css/t/tqr8e126y.css';
import '../../css/g/gc9_v39kl.css';
import '../../css/o/ojtchyqmw.css';
import '../../css/i/idca56bgc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="jwaq43bfq"/><path class="tqr8e126y wm-shine"/><path class="gc9_v39kl wm-k"/><path class="ojtchyqmw wm-a"/><path class="idca56bgc wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:holly"} {...others} />);
}

export default Component;
