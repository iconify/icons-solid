import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/frk_fo64u.css';
import '../../css/g/g-e-w8hgp.css';
import '../../css/c/cecuvlomy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="frk_fo64u"/><path class="g-e-w8hgp"/><line x1="14.5" x2="14.5" y1="7.5" y2="18"/><path class="cecuvlomy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bookend"} {...others} />);
}

export default Component;
