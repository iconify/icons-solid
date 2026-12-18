import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oih0tt62s.css';
import '../../css/x/x09v6acwi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oih0tt62s"/><path class="x09v6acwi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dress-shoe"} {...others} />);
}

export default Component;
