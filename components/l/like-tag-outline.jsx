import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c3awivb0e.css';
import '../../css/f/fv6n9xrqw.css';
import '../../css/k/k6vkg5dsh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c3awivb0e"/><path class="fv6n9xrqw"/><path class="k6vkg5dsh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-tag-outline"} {...others} />);
}

export default Component;
