import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/kqh7oncbm.css';
import '../../css/j/jo72pachk.css';
import '../../css/m/m6wo9ubvj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="kqh7oncbm"/><path class="jo72pachk"/><path class="m6wo9ubvj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:html-3-broken"} {...others} />);
}

export default Component;
