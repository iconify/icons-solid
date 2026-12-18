import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cd8cftb1i.css';
import '../../css/x/xf4greboa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cd8cftb1i"/><path class="xf4greboa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pointer-question"} {...others} />);
}

export default Component;
