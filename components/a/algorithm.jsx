import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/so81upbwn.css';
import '../../css/a/a_bl19bhu.css';
import '../../css/j/jdk66yion.css';
import '../../css/h/hq_ob8mwe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="so81upbwn"/><line x1="12" x2="12" y1="7.5" y2="9"/><path class="a_bl19bhu"/><rect class="jdk66yion"/><rect class="hq_ob8mwe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:algorithm"} {...others} />);
}

export default Component;
