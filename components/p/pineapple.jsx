import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jqq20qbxq.css';
import '../../css/f/f-vh23g9j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jqq20qbxq"/><line x1="9.53" x2="16.92" y1="9.7" y2="17.09"/><line x1="7.08" x2="14.47" y1="12.91" y2="20.3"/><line x1="7.08" x2="14.47" y1="17.09" y2="9.7"/><line x1="9.53" x2="16.92" y1="20.3" y2="12.91"/><path class="f-vh23g9j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pineapple"} {...others} />);
}

export default Component;
