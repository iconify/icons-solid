import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7wrigdjf.css';
import '../../css/m/mib1wlb4d.css';
import '../../css/y/y1qglvs0d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c7wrigdjf"/><path class="mib1wlb4d"/><path class="y1qglvs0d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:water-jug"} {...others} />);
}

export default Component;
