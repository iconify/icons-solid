import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/h/hm3qxmw8g.css';
import '../../css/z/zf39-xbtg.css';
import '../../css/h/hdfm_pb9p.css';
import '../../css/k/kcq_0iz9s.css';
import '../../css/e/eo0ijdbxg.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGeypZzbzo" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="hm3qxmw8g"/></mask><mask id="SVGAFvvgbYU" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="zf39-xbtg"/></mask></defs><g mask="url(#SVGAFvvgbYU)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGeypZzbzo)"><path class="hdfm_pb9p"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="kcq_0iz9s"/><path transform="translate(-.664 -.664)scale(1.083)" class="eo0ijdbxg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:trophy"} {...others} />);
}

export default Component;
