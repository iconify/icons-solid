import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q6a71hbuw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q6a71hbuw"/><line x1="9" x2="15" y1="10.25" y2="10.25"/><line x1="9" x2="15" y1="13.75" y2="13.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:symbol-constant"} {...others} />);
}

export default Component;
