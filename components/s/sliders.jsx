import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/h/hbtay-zfq.css';
import '../../css/v/vg7de1z9d.css';
import '../../css/s/sayf6cvsi.css';
import '../../css/r/rpza0k4cj.css';
import '../../css/e/ecfu-abph.css';
import '../../css/x/xybj0mboc.css';
import '../../css/h/hwfn8_bao.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGPE2Xpubm" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="hbtay-zfq"/></mask><mask id="SVGV6o4lcxQ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="vg7de1z9d"/></mask><mask id="SVGkmomFcQa" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="sayf6cvsi"/></mask><mask id="SVGhhqgyeig" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="rpza0k4cj"/></mask></defs><g mask="url(#SVGhhqgyeig)"><g mask="url(#SVGkmomFcQa)"><g mask="url(#SVGV6o4lcxQ)"><g mask="url(#SVGPE2Xpubm)"><path class="ecfu-abph"/></g></g></g></g><g mask="url(#SVGhhqgyeig)"><g mask="url(#SVGkmomFcQa)"><path class="xybj0mboc"/></g></g><path class="hwfn8_bao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:sliders"} {...others} />);
}

export default Component;
