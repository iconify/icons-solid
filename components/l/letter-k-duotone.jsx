import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jftamvbib.css';
import '../../css/y/y_v-gb3mf.css';
import '../../css/h/hrfr-ccon.css';
import '../../css/f/fnd7xmjvk.css';
import '../../css/i/i4qhi8b3h.css';
import '../../css/w/wo23ajbmh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jftamvbib"/><path class="y_v-gb3mf"/><path class="hrfr-ccon"/><path class="fnd7xmjvk"/><path class="i4qhi8b3h"/><path class="wo23ajbmh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:letter-k-duotone"} {...others} />);
}

export default Component;
