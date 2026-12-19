import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/k/k-qwqubrk.css';
import '../../css/y/y-b5ecc9t.css';
import '../../css/b/bazb6tb3h.css';
import '../../css/f/fy3qe3oae.css';
import '../../css/b/b4iolgbyb.css';
import '../../css/y/ymf9qhbie.css';

const viewBox = {"width":24,"height":24};
const content = `<g clip-rule="evenodd" class="n1lsf0bnc"><path class="k-qwqubrk"/><path class="y-b5ecc9t"/><path class="bazb6tb3h"/><path class="fy3qe3oae"/><path class="b4iolgbyb"/><path class="ymf9qhbie"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dribbble-bulk"} {...others} />);
}

export default Component;
