import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/uzb85gret.css';
import '../../css/y/y18qhlv8k.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="d2kvgvbvc"><path class="uzb85gret"/><path class="y18qhlv8k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:np-4x3"} {...others} />);
}

export default Component;
