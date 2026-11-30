import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z8x_nskfm.css';
import '../../css/t/tynygwbhs.css';
import '../../css/s/shta4tb4s.css';
import '../../css/x/xxhl_qq4y.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVG32nzvebq" clipPathUnits="userSpaceOnUse"><path class="z8x_nskfm"/></clipPath></defs><path class="tynygwbhs"/><g clip-path="url(#SVG32nzvebq)"><path class="shta4tb4s"/></g><path class="xxhl_qq4y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:inbox-arrow-down"} {...others} />);
}

export default Component;
