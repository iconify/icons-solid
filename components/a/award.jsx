import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/o/o079lkb5o.css';
import '../../css/m/m7jnmbx2m.css';
import '../../css/g/g768eg27r.css';
import '../../css/v/vj2kckbae.css';
import '../../css/w/wnynm7bho.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGZF0dBcXP" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="o079lkb5o"/></mask><mask id="SVG7nLkicAh" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="m7jnmbx2m"/></mask></defs><g mask="url(#SVG7nLkicAh)"><g mask="url(#SVGZF0dBcXP)"><path class="g768eg27r"/></g></g><path class="vj2kckbae"/><path class="wnynm7bho"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:award"} {...others} />);
}

export default Component;
