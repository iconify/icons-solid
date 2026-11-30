import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/j/jdv2fac5v.css';
import '../../css/j/jdipwwbid.css';
import '../../css/s/syg2bpbxj.css';
import '../../css/s/s9yvibbni.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGPhAchVtd" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="jdv2fac5v"/></mask></defs><path class="jdipwwbid"/><g mask="url(#SVGPhAchVtd)"><path class="syg2bpbxj"/></g><path class="s9yvibbni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:webcam"} {...others} />);
}

export default Component;
