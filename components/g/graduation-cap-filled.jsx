import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/ribav2bel.css';
import '../../css/n/naitytb1m.css';
import '../../css/v/vtt_9-b1s.css';
import '../../css/n/nark22gnf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ribav2bel"/><path class="naitytb1m"/><path class="vtt_9-b1s"/><path class="nark22gnf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:graduation-cap-filled"} {...others} />);
}

export default Component;
