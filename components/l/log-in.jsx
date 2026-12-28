import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/h/hm6kflb2z.css';
import '../../css/y/y-3wlmbrk.css';
import '../../css/m/mhkqazvml.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGQlaa3dMu" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="hm6kflb2z"/></mask></defs><g mask="url(#SVGQlaa3dMu)" transform="translate(-.664 -.664)scale(1.083)"><path class="y-3wlmbrk"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="mhkqazvml"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:log-in"} {...others} />);
}

export default Component;
