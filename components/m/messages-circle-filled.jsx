import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qwdp_4b2j.css';
import '../../css/p/pojv_sndp.css';
import '../../css/y/ydthh2bft.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qwdp_4b2j"/><path class="pojv_sndp"/><path class="ydthh2bft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:messages-circle-filled"} {...others} />);
}

export default Component;
