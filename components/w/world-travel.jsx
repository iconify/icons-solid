import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fz32xyb3a.css';
import '../../css/s/s1_f7dtji.css';
import '../../css/t/t650ie00d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fz32xyb3a"/><line x1="3" x2="17" y1="14" y2="14"/><path class="s1_f7dtji"/><path class="t650ie00d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:world-travel"} {...others} />);
}

export default Component;
