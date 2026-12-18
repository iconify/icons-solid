import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k6g1jgnze.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k6g1jgnze"/><line x1="11" x2="11" y1="14.5" y2="16.75"/><line x1="9.25" x2="9.25" y1="2.75" y2="4.75"/><line x1="4.25" x2="5.75" y1="4.75" y2="6.25"/><line x1="14.25" x2="12.75" y1="4.75" y2="6.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-tap"} {...others} />);
}

export default Component;
