import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/aw_43qbiy.css';
import '../../css/k/kxm7ibcgs.css';
import '../../css/w/wg_x8p7sq.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGOtG20vax" clipPathUnits="userSpaceOnUse"><path class="aw_43qbiy"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="kxm7ibcgs"/><g clip-path="url(#SVGOtG20vax)" transform="translate(-.664 -.664)scale(1.083)"><path class="wg_x8p7sq"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:plane"} {...others} />);
}

export default Component;
