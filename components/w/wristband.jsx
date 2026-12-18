import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vrra-6byc.css';
import '../../css/c/c3o9ys13d.css';
import '../../css/n/nt9hkqb4b.css';
import '../../css/x/xobt_shhi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vrra-6byc"/><path class="c3o9ys13d"/><rect class="nt9hkqb4b"/><path class="xobt_shhi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wristband"} {...others} />);
}

export default Component;
