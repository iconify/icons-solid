import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qhij5nbdy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qhij5nbdy"/><line x1="5" x2="19" y1="9.5" y2="9.5"/><line x1="7" x2="17" y1="14.5" y2="14.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-funnel"} {...others} />);
}

export default Component;
