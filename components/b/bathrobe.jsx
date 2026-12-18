import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i6uym8hie.css';
import '../../css/i/i4u0h-lnz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i6uym8hie"/><line x1="6.75" x2="17.25" y1="13" y2="13"/><path class="i4u0h-lnz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bathrobe"} {...others} />);
}

export default Component;
