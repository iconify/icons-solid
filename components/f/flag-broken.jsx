import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/b/bfqbrum8b.css';
import '../../css/g/gah7yd2ig.css';
import '../../css/b/bbvy17bhv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="bfqbrum8b"/><path class="gah7yd2ig"/><path class="bbvy17bhv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:flag-broken"} {...others} />);
}

export default Component;
