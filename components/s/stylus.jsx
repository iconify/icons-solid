import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z0p15x1lk.css';
import '../../css/f/fp9_r1yuc.css';
import '../../css/v/vffvbu2ir.css';
import '../../css/y/y0x5c-dob.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVG2dwTNdMC" clipPathUnits="userSpaceOnUse"><path class="z0p15x1lk"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="fp9_r1yuc"/><g clip-path="url(#SVG2dwTNdMC)" transform="translate(-.664 -.664)scale(1.083)"><path class="vffvbu2ir"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="y0x5c-dob"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:stylus"} {...others} />);
}

export default Component;
