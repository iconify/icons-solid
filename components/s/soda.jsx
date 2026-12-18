import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/on2gcab4k.css';
import '../../css/h/hx5rp4bzs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="on2gcab4k"/><line x1="4.75" x2="19.25" y1="10" y2="10"/><path class="hx5rp4bzs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:soda"} {...others} />);
}

export default Component;
