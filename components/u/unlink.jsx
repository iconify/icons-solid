import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/d/d05rwrb9r.css';
import '../../css/k/kt_ptrdfh.css';
import '../../css/m/mfyw3eb2z.css';
import '../../css/g/g_0byib0y.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGYvd9ybSm" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="d05rwrb9r"/></mask></defs><g mask="url(#SVGYvd9ybSm)"><path class="kt_ptrdfh"/></g><g mask="url(#SVGYvd9ybSm)"><path class="mfyw3eb2z"/></g><path class="g_0byib0y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:unlink"} {...others} />);
}

export default Component;
