import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nj2nl2bks.css';
import '../../css/o/ota1vdboq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nj2nl2bks"/><path class="ota1vdboq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-u-right-turn-down"} {...others} />);
}

export default Component;
