import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/z/z_mg1tbqa.css';
import '../../css/z/z576xbcob.css';
import '../../css/p/p3mug70nl.css';
import '../../css/m/m5_7b6b9d.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGEiyoZcel" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="z_mg1tbqa"/></mask></defs><g mask="url(#SVGEiyoZcel)"><path class="z576xbcob"/></g><g mask="url(#SVGEiyoZcel)"><path class="p3mug70nl"/></g><path class="m5_7b6b9d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:align-right"} {...others} />);
}

export default Component;
