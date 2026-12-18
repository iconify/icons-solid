import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tom9ek2iu.css';
import '../../css/v/vjfuixwyx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tom9ek2iu"/><path class="vjfuixwyx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:peacock"} {...others} />);
}

export default Component;
