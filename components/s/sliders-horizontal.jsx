import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fi77tyqtu.css';
import '../../css/h/hgqrfvbot.css';
import '../../css/d/dptrulttd.css';
import '../../css/j/je14mu6df.css';
import '../../css/c/cj3h86s8z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="fi77tyqtu"/><path class="hgqrfvbot wm-shine"/><path class="dptrulttd wm-k"/><path class="je14mu6df wm-a"/><path class="cj3h86s8z wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:sliders-horizontal"} {...others} />);
}

export default Component;
