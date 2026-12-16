import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/g/gflqw997g.css';
import '../../css/o/ob5a86d_k.css';
import '../../css/w/wi4jbrtko.css';
import '../../css/g/gjs0o5lcw.css';
import '../../css/v/vf79cdc6g.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGCeCwF3kK" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="gflqw997g"/></mask><mask id="SVG149E5bIP" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ob5a86d_k"/></mask></defs><g mask="url(#SVG149E5bIP)"><g mask="url(#SVGCeCwF3kK)"><path class="wi4jbrtko"/></g></g><path class="gjs0o5lcw"/><path class="vf79cdc6g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:key-round"} {...others} />);
}

export default Component;
