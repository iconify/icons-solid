import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e3lev1bci.css';
import '../../css/t/t93n6iygg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e3lev1bci"/><path class="t93n6iygg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:socket-wrench"} {...others} />);
}

export default Component;
