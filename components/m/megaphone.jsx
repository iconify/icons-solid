import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cuq977bhc.css';
import '../../css/i/i2xkj_bvg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cuq977bhc"/><path class="i2xkj_bvg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:megaphone"} {...others} />);
}

export default Component;
