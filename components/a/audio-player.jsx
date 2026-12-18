import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-u1ikbnw.css';
import '../../css/a/apppntr_r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="w-u1ikbnw"/><path class="apppntr_r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:audio-player"} {...others} />);
}

export default Component;
