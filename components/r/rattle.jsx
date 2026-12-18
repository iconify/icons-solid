import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k6doesqnh.css';
import '../../css/s/spr04bbtp.css';
import '../../css/c/coifb-bel.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="k6doesqnh"/><line x1="11.46" x2="7.59" y1="12.54" y2="16.41"/><circle class="spr04bbtp"/><path class="coifb-bel"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rattle"} {...others} />);
}

export default Component;
