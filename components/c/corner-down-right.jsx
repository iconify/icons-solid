import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b1gttpbzo.css';
import '../../css/p/podsi-uhm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b1gttpbzo"/><path class="podsi-uhm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:corner-down-right"} {...others} />);
}

export default Component;
