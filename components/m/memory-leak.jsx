import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ctl-hib4p.css';
import '../../css/h/hfqcspf5b.css';
import '../../css/l/lp2_c4b-n.css';
import '../../css/b/br-xjqb5z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ctl-hib4p"/><rect class="hfqcspf5b"/><rect class="lp2_c4b-n"/><path class="br-xjqb5z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:memory-leak"} {...others} />);
}

export default Component;
