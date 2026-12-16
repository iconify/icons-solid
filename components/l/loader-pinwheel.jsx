import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/r/r0kh_ebqo.css';
import '../../css/b/bi66mbbfz.css';
import '../../css/u/uu33brb9k.css';
import '../../css/z/z8l8n2b3n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="r0kh_ebqo"/><path class="bi66mbbfz wm-shine"/><path class="uu33brb9k wm-k"/><path class="wm-a z8l8n2b3n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:loader-pinwheel"} {...others} />);
}

export default Component;
