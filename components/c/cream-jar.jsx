import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/uhwu9pb7p.css';
import '../../css/p/p90_15bwf.css';
import '../../css/v/vh78qtb2q.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGWQNozcbj" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="uhwu9pb7p"/></mask></defs><g mask="url(#SVGWQNozcbj)"><path class="p90_15bwf"/></g><path class="vh78qtb2q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cream-jar"} {...others} />);
}

export default Component;
