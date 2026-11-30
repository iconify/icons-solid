import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/e/eua9phbkq.css';
import '../../css/b/byn60bjwg.css';
import '../../css/w/wg_yqib6s.css';
import '../../css/i/imk5z42qd.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGLeSAZbvB" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="eua9phbkq"/></mask><mask id="SVGoiVcXdCE" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="byn60bjwg"/></mask></defs><g mask="url(#SVGoiVcXdCE)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGLeSAZbvB)"><path class="wg_yqib6s"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="imk5z42qd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:music"} {...others} />);
}

export default Component;
