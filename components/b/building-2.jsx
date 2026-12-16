import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/ea0lwhj5k.css';
import '../../css/m/mrfr6nbnp.css';
import '../../css/w/wyxvodmdf.css';
import '../../css/z/znwzmgqsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ea0lwhj5k"/><path class="mrfr6nbnp wm-shine"/><path class="wm-k wyxvodmdf"/><path class="wm-a znwzmgqsr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:building-2"} {...others} />);
}

export default Component;
