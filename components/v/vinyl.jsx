import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/i/irn_pfcrt.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/w/wlulq4beh.css';
import '../../css/i/itl6dbbfm.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG6tzSmbIq" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="irn_pfcrt"/></mask></defs><path class="h9qe0ib-l"/><g mask="url(#SVG6tzSmbIq)"><path class="wlulq4beh"/></g><path class="itl6dbbfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:vinyl"} {...others} />);
}

export default Component;
