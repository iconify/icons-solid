import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/x/x9g_cdk-h.css';
import '../../css/p/p09chcc0u.css';
import '../../css/o/olhekdwcd.css';
import '../../css/t/tex7_bbcz.css';
import '../../css/t/tbebrsbpq.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG1YkcibzV" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="x9g_cdk-h"/></mask></defs><g mask="url(#SVG1YkcibzV)"><path class="p09chcc0u"/></g><g mask="url(#SVG1YkcibzV)"><path class="olhekdwcd"/></g><g mask="url(#SVG1YkcibzV)"><path class="tex7_bbcz"/></g><path class="tbebrsbpq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:drum"} {...others} />);
}

export default Component;
