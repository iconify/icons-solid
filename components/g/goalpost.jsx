import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/agb_ilbug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="6.5" x2="6.5" y1="3" y2="21"/><line x1="17.5" x2="17.5" y1="3" y2="21"/><line x1="6.5" x2="17.5" y1="14" y2="14"/><path class="agb_ilbug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:goalpost"} {...others} />);
}

export default Component;
