import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ig50veboi.css';
import '../../css/c/cdj5e1p9p.css';
import '../../css/j/jkwqvbbbr.css';
import '../../css/n/ns855abbc.css';
import '../../css/q/q8995_brv.css';
import '../../css/k/kw8vpu54t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ig50veboi wm-shadow"/><path class="cdj5e1p9p"/><path class="jkwqvbbbr"/><path class="ns855abbc"/><path class="q8995_brv"/><path class="kw8vpu54t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:folder-code"} {...others} />);
}

export default Component;
