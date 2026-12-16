import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/ojm0g0b0w.css';
import '../../css/c/cvkvj-pkr.css';
import '../../css/f/f-7ggccxk.css';
import '../../css/u/uu33brb9k.css';
import '../../css/u/uy2x--bdm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ojm0g0b0w"/><path class="cvkvj-pkr"/><path class="f-7ggccxk wm-shine"/><path class="uu33brb9k wm-k"/><path class="uy2x--bdm wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:circle-dot"} {...others} />);
}

export default Component;
