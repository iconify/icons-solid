import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/bo6wd-bse.css';
import '../../css/l/la75y7a8d.css';
import '../../css/t/txzq0xbre.css';
import '../../css/p/pn8rj1b-f.css';
import '../../css/y/y75u7gbnh.css';
import '../../css/x/xu6k0soql.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="bo6wd-bse wm-shadow"/><path class="la75y7a8d"/><path class="txzq0xbre"/><path class="pn8rj1b-f"/><path class="y75u7gbnh"/><path class="xu6k0soql"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:map-pinned"} {...others} />);
}

export default Component;
