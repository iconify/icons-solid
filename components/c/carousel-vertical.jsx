import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p0_cwgujl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="p0_cwgujl"/><line x1="7" x2="17" y1="3.5" y2="3.5"/><line x1="7" x2="17" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:carousel-vertical"} {...others} />);
}

export default Component;
