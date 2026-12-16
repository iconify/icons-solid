import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wzhhc1lej.css';
import '../../css/i/i1f5ipq7w.css';
import '../../css/g/ghg4oyk-j.css';
import '../../css/x/xvfktpu0l.css';
import '../../css/y/yv6hz0dbe.css';
import '../../css/p/poz7oqbtp.css';
import '../../css/i/iahan4b5b.css';
import '../../css/z/zaezd5lkm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wzhhc1lej"/><path class="i1f5ipq7w"/><path class="ghg4oyk-j wm-shine"/><path class="wm-k xvfktpu0l"/><path class="wm-a yv6hz0dbe"/><path class="poz7oqbtp"/><path class="iahan4b5b"/><path class="wm-shine zaezd5lkm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:choco-strawberry"} {...others} />);
}

export default Component;
