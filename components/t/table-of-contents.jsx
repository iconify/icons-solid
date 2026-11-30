import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/z/zi5_mwxyj.css';
import '../../css/s/sx97gmbkg.css';
import '../../css/y/y8-4yfb8l.css';
import '../../css/i/igox-59ld.css';
import '../../css/z/zo4h7emry.css';
import '../../css/u/u3xs4fb0h.css';
import '../../css/s/s0x1uxbjs.css';
import '../../css/h/hhoui-zuu.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGfBvHXb2r" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="zi5_mwxyj"/></mask><mask id="SVGdtyKWdxt" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="sx97gmbkg"/></mask></defs><g mask="url(#SVGdtyKWdxt)"><g mask="url(#SVGfBvHXb2r)"><path class="y8-4yfb8l"/></g></g><g mask="url(#SVGdtyKWdxt)"><path class="igox-59ld"/></g><path class="zo4h7emry"/><path class="u3xs4fb0h"/><path class="s0x1uxbjs"/><path class="hhoui-zuu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:table-of-contents"} {...others} />);
}

export default Component;
