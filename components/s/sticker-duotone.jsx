import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c2dvy5bdn.css';
import '../../css/z/zmuljubko.css';
import '../../css/f/fozu75u1u.css';
import '../../css/i/i90ro-b9c.css';
import '../../css/v/vcgvwpbbv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c2dvy5bdn"/><path class="c2dvy5bdn"/><path class="zmuljubko"/><path class="fozu75u1u"/><path class="i90ro-b9c"/><path class="vcgvwpbbv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sticker-duotone"} {...others} />);
}

export default Component;
