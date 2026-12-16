import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fcz9jen3o.css';
import '../../css/d/djq4w7bza.css';
import '../../css/i/i6_64ebtj.css';
import '../../css/r/rijp4jb6p.css';
import '../../css/z/zpegg_bij.css';
import '../../css/j/jlqd4ibbr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="fcz9jen3o"/><path class="djq4w7bza wm-shine"/><path class="i6_64ebtj wm-k"/><path class="rijp4jb6p wm-a"/><path class="zpegg_bij"/><path class="jlqd4ibbr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:plane-takeoff"} {...others} />);
}

export default Component;
