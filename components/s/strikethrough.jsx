import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tw_lo2bof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tw_lo2bof"/><line x1="4" x2="20" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:strikethrough"} {...others} />);
}

export default Component;
