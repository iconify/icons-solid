import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/c/cxdrv2b1d.css';
import '../../css/e/ekssc8bcg.css';
import '../../css/t/t2u6373mj.css';
import '../../css/u/u0nihaclc.css';
import '../../css/u/u8bemabpd.css';
import '../../css/q/qryq3ub4w.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGVdLTc8NI" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="cxdrv2b1d"/></mask><mask id="SVGjdn0YdmO" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ekssc8bcg"/></mask></defs><g mask="url(#SVGjdn0YdmO)"><g mask="url(#SVGVdLTc8NI)"><path class="t2u6373mj"/></g></g><path class="u0nihaclc"/><path class="u8bemabpd"/><path class="qryq3ub4w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:wristwatch"} {...others} />);
}

export default Component;
