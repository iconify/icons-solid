import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kd28j-6ax.css';
import '../../css/q/qhlcopead.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="kd28j-6ax"/><rect class="qhlcopead"/><line x1="10.75" x2="13.25" y1="11.75" y2="11.75"/><line x1="12" x2="12" y1="14.75" y2="21"/><line x1="9" x2="15" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:parking-meter"} {...others} />);
}

export default Component;
