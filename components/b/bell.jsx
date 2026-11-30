import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/l/lmvz87b3f.css';
import '../../css/c/cjpp4hdik.css';
import '../../css/v/v_emm2b_h.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGwIHdtdnS" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="lmvz87b3f"/></mask></defs><g mask="url(#SVGwIHdtdnS)" transform="translate(-.664 -.664)scale(1.083)"><path class="cjpp4hdik"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="v_emm2b_h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:bell"} {...others} />);
}

export default Component;
