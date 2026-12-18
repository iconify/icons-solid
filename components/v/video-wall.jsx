import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j21w-nh2p.css';
import '../../css/u/u735es5um.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="j21w-nh2p"/><path class="u735es5um"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:video-wall"} {...others} />);
}

export default Component;
