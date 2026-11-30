import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/m/mf24v3b9v.css';
import '../../css/w/w-3q-hzgc.css';
import '../../css/r/r9ftplb1u.css';
import '../../css/v/vwdu73b8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="mf24v3b9v"/><path class="w-3q-hzgc"/><path class="r9ftplb1u"/><path class="vwdu73b8x"/><path class="irrffbcbq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:contact-round-duotone"} {...others} />);
}

export default Component;
