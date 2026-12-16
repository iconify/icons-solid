import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/w9lpt7bgw.css';
import '../../css/w/wj4_dvpjh.css';
import '../../css/r/r-vhvkb4t.css';
import '../../css/x/xch_imb9i.css';
import '../../css/e/e898ui9aj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="w9lpt7bgw wm-shadow"/><path class="wj4_dvpjh"/><path class="r-vhvkb4t"/><path class="xch_imb9i"/><path class="e898ui9aj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:squirrel"} {...others} />);
}

export default Component;
