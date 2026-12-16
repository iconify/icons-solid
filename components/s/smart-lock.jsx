import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/g/g8-t95b8j.css';
import '../../css/q/qdkuj3bfp.css';
import '../../css/n/nv-9mob_n.css';
import '../../css/k/k58_1q4le.css';
import '../../css/t/ta_kt7bjb.css';
import '../../css/z/z3wuhacnc.css';
import '../../css/j/jeijoyxfp.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGvug9fbNq" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="g8-t95b8j"/></mask></defs><g mask="url(#SVGvug9fbNq)"><path class="qdkuj3bfp"/></g><g mask="url(#SVGvug9fbNq)"><path class="nv-9mob_n"/></g><g mask="url(#SVGvug9fbNq)"><path class="k58_1q4le"/></g><g mask="url(#SVGvug9fbNq)"><path class="ta_kt7bjb"/></g><g mask="url(#SVGvug9fbNq)"><path class="z3wuhacnc"/></g><path class="jeijoyxfp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:smart-lock"} {...others} />);
}

export default Component;
