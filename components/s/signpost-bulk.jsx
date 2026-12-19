import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jj3ltbbfk.css';
import '../../css/j/j-ubu5xen.css';
import '../../css/r/rvs61c2cp.css';
import '../../css/z/zeoih0b-i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jj3ltbbfk"/><path class="j-ubu5xen"/><path class="rvs61c2cp"/><path class="zeoih0b-i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:signpost-bulk"} {...others} />);
}

export default Component;
