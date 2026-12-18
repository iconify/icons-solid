import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a8l8skb8b.css';
import '../../css/o/obh-iclmx.css';
import '../../css/t/tbpq_nu5e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a8l8skb8b"/><path class="obh-iclmx"/><line x1="12" x2="12" y1="9" y2="21"/><path class="tbpq_nu5e"/><line x1="14" x2="16" y1="14" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lab-coat"} {...others} />);
}

export default Component;
