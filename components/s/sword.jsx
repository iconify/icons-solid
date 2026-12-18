import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/roiii4kdt.css';
import '../../css/e/eo0lw0b3d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="roiii4kdt"/><circle class="eo0lw0b3d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sword"} {...others} />);
}

export default Component;
