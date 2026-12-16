import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uld4dgb9e.css';
import '../../css/x/xhta_8bqb.css';
import '../../css/n/n6hprj6li.css';
import '../../css/g/gc_i0195n.css';
import '../../css/v/vk768i-fn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="uld4dgb9e"/><path class="xhta_8bqb"/><path class="n6hprj6li wm-shine"/><path class="gc_i0195n wm-k"/><path class="vk768i-fn wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:tent"} {...others} />);
}

export default Component;
