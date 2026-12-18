import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r0n-72byn.css';
import '../../css/d/de5z9ab9t.css';
import '../../css/p/p18vgsr-x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="r0n-72byn"/><rect class="de5z9ab9t"/><path class="p18vgsr-x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:jump-rope"} {...others} />);
}

export default Component;
