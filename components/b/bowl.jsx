import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u8u677zmh.css';
import '../../css/s/slplev_xx.css';
import '../../css/y/ysdx3l7-q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="u8u677zmh"/><path class="slplev_xx"/><path class="ysdx3l7-q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bowl"} {...others} />);
}

export default Component;
