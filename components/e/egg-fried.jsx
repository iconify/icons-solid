import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v270wt7oe.css';
import '../../css/h/ho5lcqbyp.css';
import '../../css/r/rkz2frb4x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v270wt7oe"/><circle class="ho5lcqbyp"/><path class="rkz2frb4x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:egg-fried"} {...others} />);
}

export default Component;
