import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1vjrvbkn.css';
import '../../css/l/l4lqkkbej.css';
import '../../css/t/tz--e356w.css';
import '../../css/p/p3aw6bn_p.css';
import '../../css/n/nxlthcg8y.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="c1vjrvbkn"/><path transform="translate(-.664 -.664)scale(1.083)" class="l4lqkkbej"/><path transform="translate(-.664 -.664)scale(1.083)" class="tz--e356w"/><path transform="translate(-.664 -.664)scale(1.083)" class="p3aw6bn_p"/><path transform="translate(-.664 -.664)scale(1.083)" class="nxlthcg8y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:presentation"} {...others} />);
}

export default Component;
