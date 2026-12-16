import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/rfnj31a9w.css';
import '../../css/w/woprycbtv.css';
import '../../css/w/wlulq4beh.css';
import '../../css/d/dbu6s2bhg.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGPIP3iegT" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="rfnj31a9w"/></mask></defs><g mask="url(#SVGPIP3iegT)"><path class="woprycbtv"/></g><path class="wlulq4beh"/><path class="dbu6s2bhg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:security-key"} {...others} />);
}

export default Component;
