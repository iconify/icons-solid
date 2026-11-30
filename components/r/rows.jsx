import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/uexr1xbss.css';
import '../../css/t/tynygwbhs.css';
import '../../css/x/xs0ax1buj.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGMdS5EeEg" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="uexr1xbss"/></mask></defs><g mask="url(#SVGMdS5EeEg)"><path class="tynygwbhs"/></g><path class="xs0ax1buj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:rows"} {...others} />);
}

export default Component;
