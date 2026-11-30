import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/w/wspspm93y.css';
import '../../css/j/jcosimb8z.css';
import '../../css/j/jtsvekbsn.css';
import '../../css/w/w8-52nkfi.css';
import '../../css/t/tnwzvlb3h.css';
import '../../css/e/ekpd3yb5f.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGcJqtWcWD" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="wspspm93y"/></mask><mask id="SVGGvIdBbEu" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="jcosimb8z"/><path class="jtsvekbsn"/></mask></defs><g mask="url(#SVGcJqtWcWD)"><path class="w8-52nkfi"/></g><g mask="url(#SVGcJqtWcWD)"><path class="tnwzvlb3h"/></g><g mask="url(#SVGGvIdBbEu)"><path class="ekpd3yb5f"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:tractor"} {...others} />);
}

export default Component;
