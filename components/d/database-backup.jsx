import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/y/ybis5fb1d.css';
import '../../css/y/yvgjoccfd.css';
import '../../css/i/ivanj4iym.css';
import '../../css/w/wn2fgivoj.css';
import '../../css/e/e1kcfac7v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ybis5fb1d"/><path class="wm-shine yvgjoccfd"/><path class="ivanj4iym wm-k"/><path class="wm-a wn2fgivoj"/><path class="e1kcfac7v wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:database-backup"} {...others} />);
}

export default Component;
