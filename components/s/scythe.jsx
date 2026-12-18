import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mkb506jpn.css';
import '../../css/z/zr0_edbrd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mkb506jpn"/><path class="zr0_edbrd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:scythe"} {...others} />);
}

export default Component;
