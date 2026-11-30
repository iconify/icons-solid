import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/q/qzjmknbra.css';
import '../../css/t/tynygwbhs.css';
import '../../css/t/tw1mdg0_z.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGWwaMwd0K" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="qzjmknbra"/></mask></defs><g mask="url(#SVGWwaMwd0K)"><path class="tynygwbhs"/></g><path class="tw1mdg0_z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:split-view"} {...others} />);
}

export default Component;
