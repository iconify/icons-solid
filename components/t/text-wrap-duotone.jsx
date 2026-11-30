import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l71lrjbtk.css';
import '../../css/h/hrvgi0bdw.css';
import '../../css/b/b29idysmu.css';
import '../../css/z/z14bigyem.css';
import '../../css/t/t0r_9sbeh.css';
import '../../css/u/uvdjpkb4l.css';
import '../../css/i/i9nut27yw.css';
import '../../css/k/k6nj2fbya.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l71lrjbtk"/><path class="hrvgi0bdw"/><path class="b29idysmu"/><path class="z14bigyem"/><path class="t0r_9sbeh"/><path class="uvdjpkb4l"/><path class="i9nut27yw"/><path class="k6nj2fbya"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:text-wrap-duotone"} {...others} />);
}

export default Component;
