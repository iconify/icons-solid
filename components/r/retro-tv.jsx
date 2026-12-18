import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qze2roiss.css';
import '../../css/q/qkjne7zyc.css';
import '../../css/l/ly741vbdn.css';
import '../../css/x/x5hrt8bzf.css';
import '../../css/f/fe_lcqosb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qze2roiss"/><rect class="qkjne7zyc"/><circle class="ly741vbdn"/><circle class="x5hrt8bzf"/><path class="fe_lcqosb"/><line x1="6" x2="6" y1="19" y2="21"/><line x1="18" x2="18" y1="19" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:retro-tv"} {...others} />);
}

export default Component;
