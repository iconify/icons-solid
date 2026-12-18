import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r8wxzetms.css';
import '../../css/q/qexqi5bar.css';
import '../../css/p/p2a29tbjw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r8wxzetms"/><circle class="qexqi5bar"/><path class="p2a29tbjw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:nurse"} {...others} />);
}

export default Component;
