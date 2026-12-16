import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/iv05shbki.css';
import '../../css/h/hg8vwbcvw.css';
import '../../css/e/ej-ginuti.css';
import '../../css/g/gc9ew1bqh.css';
import '../../css/l/l2fpngjgy.css';
import '../../css/j/jxwpy8bte.css';
import '../../css/n/navlitbzh.css';
import '../../css/c/cioog4b1g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="iv05shbki"/><path class="hg8vwbcvw"/><path class="ej-ginuti"/><path class="gc9ew1bqh wm-shine"/><path class="l2fpngjgy wm-k"/><path class="jxwpy8bte wm-a"/><path class="navlitbzh"/><path class="cioog4b1g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:folder-heart"} {...others} />);
}

export default Component;
