import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/unw85dbbh.css';
import '../../css/z/zg2k630th.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="unw85dbbh"/><path class="zg2k630th"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mango"} {...others} />);
}

export default Component;
