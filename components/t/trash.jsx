import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/a/aj-icnznp.css';
import '../../css/q/qyeuhxb3i.css';
import '../../css/u/uzt2pl14t.css';
import '../../css/t/t6vx-kb-z.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGUBJ1vcuH" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="aj-icnznp"/></mask></defs><g mask="url(#SVGUBJ1vcuH)"><path class="qyeuhxb3i"/></g><path class="uzt2pl14t"/><path class="t6vx-kb-z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:trash"} {...others} />);
}

export default Component;
