import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/fnehddc4q.css';
import '../../css/c/c6qwrwbbw.css';
import '../../css/g/gt-clybqh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="fnehddc4q"/><path class="c6qwrwbbw"/><path class="gt-clybqh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-2-broken"} {...others} />);
}

export default Component;
