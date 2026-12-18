import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c2ivscc0p.css';
import '../../css/l/l637jnbfr.css';
import '../../css/d/dczgr3gst.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c2ivscc0p"/><path class="l637jnbfr"/><line x1="14.5" x2="14.5" y1="12.5" y2="17.5"/><path class="dczgr3gst"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:butter"} {...others} />);
}

export default Component;
