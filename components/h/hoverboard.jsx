import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e9-7-8-2z.css';
import '../../css/n/njou3pbkr.css';
import '../../css/c/c6tmdd2mc.css';
import '../../css/i/iyom3zkbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="e9-7-8-2z"/><line x1="12" x2="12" y1="6.75" y2="12.5"/><path class="njou3pbkr"/><rect class="c6tmdd2mc"/><rect class="iyom3zkbq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hoverboard"} {...others} />);
}

export default Component;
