import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/znxz6dbzw.css';
import '../../css/t/tynygwbhs.css';
import '../../css/s/shta4tb4s.css';
import '../../css/g/gp5iacb1x.css';
import '../../css/p/ppyvvwbfe.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGuPX0levc" clipPathUnits="userSpaceOnUse"><path class="znxz6dbzw"/></clipPath></defs><path class="tynygwbhs"/><g clip-path="url(#SVGuPX0levc)"><path class="shta4tb4s"/></g><path class="gp5iacb1x"/><path class="ppyvvwbfe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:app-window"} {...others} />);
}

export default Component;
