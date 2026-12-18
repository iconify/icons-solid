import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dqrfzhswt.css';
import '../../css/q/q8k_oi3wj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dqrfzhswt"/><path class="q8k_oi3wj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:colour-tuning"} {...others} />);
}

export default Component;
