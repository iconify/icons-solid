import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/rdny3ewct.css';
import '../../css/t/tynygwbhs.css';
import '../../css/d/d2sk-5b3i.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG37NB4cPg" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="rdny3ewct"/></mask></defs><g mask="url(#SVG37NB4cPg)"><path class="tynygwbhs"/></g><path class="d2sk-5b3i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:panel-bottom"} {...others} />);
}

export default Component;
