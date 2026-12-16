import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/e5glhbz4d.css';
import '../../css/r/rb30jyq9v.css';
import '../../css/r/rhm3cwb_v.css';
import '../../css/w/w4ryxhbck.css';
import '../../css/b/bkatif-of.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="e5glhbz4d"/><path class="rb30jyq9v wm-k"/><path class="rhm3cwb_v wm-k"/><path class="w4ryxhbck wm-a"/><path class="bkatif-of wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:jalebi"} {...others} />);
}

export default Component;
