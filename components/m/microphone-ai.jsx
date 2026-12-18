import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e55loobuh.css';
import '../../css/p/p3dg9abrj.css';
import '../../css/u/uvbcjj8is.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e55loobuh"/><path class="p3dg9abrj"/><path class="uvbcjj8is"/><path class="rytnqh4-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:microphone-ai"} {...others} />);
}

export default Component;
