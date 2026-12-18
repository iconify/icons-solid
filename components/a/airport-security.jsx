import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o2u1dcxcm.css';
import '../../css/u/unmjjutjp.css';
import '../../css/v/vzeumxbqr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o2u1dcxcm"/><circle class="unmjjutjp"/><path class="vzeumxbqr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:airport-security"} {...others} />);
}

export default Component;
