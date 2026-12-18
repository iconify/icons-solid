import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bsixftmxf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="8" x2="8" y1="20.5" y2="3.5"/><path class="bsixftmxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-merge-left"} {...others} />);
}

export default Component;
