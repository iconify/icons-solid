import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ic5f75rby.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ic5f75rby"/><line x1="4.5" x2="16" y1="17.75" y2="17.75"/><line x1="9" x2="20.5" y1="21.25" y2="21.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-moon-fog"} {...others} />);
}

export default Component;
