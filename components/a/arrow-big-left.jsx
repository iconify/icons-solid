import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/u--yz8qgh.css';
import '../../css/a/azubyubup.css';
import '../../css/r/r1ammibmp.css';
import '../../css/g/grg5-0b8c.css';
import '../../css/h/hh0qbabys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="u--yz8qgh wm-shadow"/><path class="azubyubup"/><path class="r1ammibmp"/><path class="grg5-0b8c"/><path class="hh0qbabys"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:arrow-big-left"} {...others} />);
}

export default Component;
