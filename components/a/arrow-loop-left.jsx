import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u6htqnbve.css';
import '../../css/q/qyw3g01ub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u6htqnbve"/><path class="qyw3g01ub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-loop-left"} {...others} />);
}

export default Component;
