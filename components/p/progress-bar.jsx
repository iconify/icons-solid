import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/napvxxxiq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="napvxxxiq"/><line x1="5.5" x2="12.5" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:progress-bar"} {...others} />);
}

export default Component;
