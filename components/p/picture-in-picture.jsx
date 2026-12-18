import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tudjbd2xs.css';
import '../../css/g/gxk5k_b3i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="tudjbd2xs"/><rect class="gxk5k_b3i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:picture-in-picture"} {...others} />);
}

export default Component;
