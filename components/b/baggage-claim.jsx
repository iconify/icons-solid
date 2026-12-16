import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/h6bp32b8u.css';
import '../../css/l/l3vho10-v.css';
import '../../css/q/q-_zpab-o.css';
import '../../css/i/io9edtitl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="h6bp32b8u wm-shadow"/><path class="l3vho10-v"/><path class="q-_zpab-o"/><path class="io9edtitl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:baggage-claim"} {...others} />);
}

export default Component;
