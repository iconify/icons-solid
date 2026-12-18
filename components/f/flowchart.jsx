import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uytmsvuun.css';
import '../../css/i/i8ledyb7r.css';
import '../../css/s/sbaoe9b7f.css';
import '../../css/w/wl-qrsz8v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="uytmsvuun"/><line x1="12" x2="12" y1="7" y2="9"/><path class="i8ledyb7r"/><line x1="12" x2="12" y1="15.5" y2="17"/><rect class="sbaoe9b7f"/><path class="wl-qrsz8v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:flowchart"} {...others} />);
}

export default Component;
