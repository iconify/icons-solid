import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ea1zrba9u.css';
import '../../css/q/qrrgnxb_v.css';
import '../../css/w/w4qigtxsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ea1zrba9u"/><path class="qrrgnxb_v"/><path class="w4qigtxsc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:makeup-brush"} {...others} />);
}

export default Component;
