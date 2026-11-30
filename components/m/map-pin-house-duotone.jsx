import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fb0p82bow.css';
import '../../css/j/jy9mvmxrh.css';
import '../../css/j/j-htu1e7b.css';
import '../../css/z/znyliiw1x.css';
import '../../css/x/xfleyxklg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fb0p82bow"/><path class="jy9mvmxrh"/><path class="j-htu1e7b"/><path class="jy9mvmxrh"/><path class="znyliiw1x"/><path class="xfleyxklg"/><path class="j-htu1e7b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:map-pin-house-duotone"} {...others} />);
}

export default Component;
