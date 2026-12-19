import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jgwyzgjog.css';
import '../../css/y/y4tp-5bvb.css';
import '../../css/r/rhggk_4fl.css';
import '../../css/t/tp79opjlk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jgwyzgjog"/><path class="y4tp-5bvb"/><path class="rhggk_4fl"/><path class="tp79opjlk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-filter-outline"} {...others} />);
}

export default Component;
