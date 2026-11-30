import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/flmz9m9tk.css';
import '../../css/a/aw-w_ibll.css';
import '../../css/b/bti6xigun.css';
import '../../css/e/eaffw_gpc.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGh733mdyL" clipPathUnits="userSpaceOnUse"><path class="flmz9m9tk"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="aw-w_ibll"/><g clip-path="url(#SVGh733mdyL)" transform="translate(-.664 -.664)scale(1.083)"><path class="bti6xigun"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="eaffw_gpc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:birdhouse"} {...others} />);
}

export default Component;
