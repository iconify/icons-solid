import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qpk9xfyim.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="7.5" y1="5.5" y2="5.5"/><path class="qpk9xfyim"/><line x1="11" x2="20.5" y1="5.5" y2="5.5"/><line x1="3.5" x2="20.5" y1="10.25" y2="10.25"/><line x1="3.5" x2="20.5" y1="15" y2="15"/><line x1="3.5" x2="13" y1="19.75" y2="19.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:indent-first-line"} {...others} />);
}

export default Component;
