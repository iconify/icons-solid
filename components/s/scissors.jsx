import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nh_r08h_m.css';
import '../../css/m/mckc8v7bq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="nh_r08h_m"/><circle class="mckc8v7bq"/><line x1="8.25" x2="17.5" y1="15.25" y2="3.75"/><line x1="15.75" x2="6.5" y1="15.25" y2="3.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:scissors"} {...others} />);
}

export default Component;
