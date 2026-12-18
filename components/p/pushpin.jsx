import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yqjaoyjdx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yqjaoyjdx"/><line x1="12" x2="12" y1="13.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pushpin"} {...others} />);
}

export default Component;
