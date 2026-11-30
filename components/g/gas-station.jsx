import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/i/i0r1gsbpb.css';
import '../../css/j/j7cppobsd.css';
import '../../css/t/t_3xx7buj.css';
import '../../css/o/on1a9wbzf.css';
import '../../css/n/n9dxg_bhu.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG7lFNHc4U" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="i0r1gsbpb"/></mask></defs><g mask="url(#SVG7lFNHc4U)"><path class="j7cppobsd"/></g><path class="t_3xx7buj"/><path class="on1a9wbzf"/><path class="n9dxg_bhu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:gas-station"} {...others} />);
}

export default Component;
