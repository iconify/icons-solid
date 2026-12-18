import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wkwjq7bgo.css';
import '../../css/o/oyocw9bsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wkwjq7bgo"/><path class="oyocw9bsz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:reply"} {...others} />);
}

export default Component;
