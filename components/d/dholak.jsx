import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/i5jkyfbio.css';
import '../../css/m/m6dlot_ns.css';
import '../../css/i/ilxck3qgy.css';
import '../../css/h/h1tsn_3wq.css';
import '../../css/b/bsjuihblq.css';
import '../../css/f/f0p7mosim.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="i5jkyfbio"/><path class="m6dlot_ns"/><path class="ilxck3qgy wm-shine"/><path class="h1tsn_3wq wm-k"/><path class="bsjuihblq wm-a"/><path class="f0p7mosim wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:dholak"} {...others} />);
}

export default Component;
