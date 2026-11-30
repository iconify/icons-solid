import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/usogfzb2z.css';
import '../../css/v/vmvr4hogt.css';
import '../../css/l/l-a28mbuw.css';
import '../../css/e/emgyx81aq.css';
import '../../css/x/x1pj56c2l.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGZTZducbd" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="usogfzb2z"/></mask><mask id="SVGaAGSheNm" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="vmvr4hogt"/></mask></defs><g mask="url(#SVGZTZducbd)"><path class="l-a28mbuw"/></g><g mask="url(#SVGaAGSheNm)"><path class="emgyx81aq"/></g><path class="x1pj56c2l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:trailer"} {...others} />);
}

export default Component;
