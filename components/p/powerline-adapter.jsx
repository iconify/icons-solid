import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/refzk_bzh.css';
import '../../css/l/l95l3wyfy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="refzk_bzh"/><line x1="9.5" x2="9.5" y1="2.75" y2="6.5"/><line x1="14.5" x2="14.5" y1="2.75" y2="6.5"/><path class="l95l3wyfy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:powerline-adapter"} {...others} />);
}

export default Component;
