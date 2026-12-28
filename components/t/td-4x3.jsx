import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/n_37o2z3g.css';
import '../../css/n/nv65zsn4h.css';
import '../../css/a/a-30z9bkj.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="d2kvgvbvc"><path class="n_37o2z3g"/><path class="nv65zsn4h"/><path class="a-30z9bkj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:td-4x3"} {...others} />);
}

export default Component;
