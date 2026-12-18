import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ungknccnk.css';
import '../../css/j/jkukymb4j.css';
import '../../css/j/jkc1l-bvd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ungknccnk"/><path class="jkukymb4j"/><path class="jkc1l-bvd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:spline-pointer"} {...others} />);
}

export default Component;
