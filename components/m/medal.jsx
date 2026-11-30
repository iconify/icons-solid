import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/v/vyr6enx8w.css';
import '../../css/h/hpjlskbmj.css';
import '../../css/v/vev340ksi.css';
import '../../css/l/l07my_bpj.css';
import '../../css/z/z8k8-3bfc.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG3gOIcewe" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="vyr6enx8w"/></mask><mask id="SVGV9GueTAB" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="hpjlskbmj"/></mask></defs><g mask="url(#SVGV9GueTAB)"><g mask="url(#SVG3gOIcewe)"><path class="vev340ksi"/></g></g><path class="l07my_bpj"/><path class="z8k8-3bfc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:medal"} {...others} />);
}

export default Component;
