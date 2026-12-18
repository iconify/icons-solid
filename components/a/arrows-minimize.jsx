import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/si4k9bcrr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4" x2="10" y1="4" y2="10"/><line x1="20" x2="14" y1="4" y2="10"/><line x1="20" x2="14" y1="20" y2="14"/><line x1="4" x2="10" y1="20" y2="14"/><path class="si4k9bcrr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrows-minimize"} {...others} />);
}

export default Component;
