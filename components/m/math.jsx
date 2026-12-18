import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="7.5" x2="7.5" y1="4.5" y2="10.5"/><line x1="4.5" x2="10.5" y1="7.5" y2="7.5"/><line x1="13.5" x2="19.5" y1="7.5" y2="7.5"/><line x1="5.25" x2="9.75" y1="14.25" y2="18.75"/><line x1="9.75" x2="5.25" y1="14.25" y2="18.75"/><line x1="13.5" x2="19.5" y1="14.75" y2="14.75"/><line x1="13.5" x2="19.5" y1="18.25" y2="18.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:math"} {...others} />);
}

export default Component;
