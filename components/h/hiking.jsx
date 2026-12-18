import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qxknl4b5d.css';
import '../../css/z/z5bpcmb5q.css';
import '../../css/j/j-xi_x97k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="qxknl4b5d"/><path class="z5bpcmb5q"/><rect class="j-xi_x97k"/><line x1="16" x2="17.5" y1="9.5" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hiking"} {...others} />);
}

export default Component;
