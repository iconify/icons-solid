import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hquge8bfa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hquge8bfa"/><line x1="13.35" x2="7.5" y1="10.81" y2="20.75"/><line x1="13.35" x2="16.5" y1="10.81" y2="20.75"/><line x1="13.35" x2="13.35" y1="10.81" y2="20.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:telescope"} {...others} />);
}

export default Component;
