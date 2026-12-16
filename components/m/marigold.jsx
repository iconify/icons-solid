import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/maij0ac9p.css';
import '../../css/d/d51oq3brf.css';
import '../../css/s/spxfuabui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="maij0ac9p wm-k"/><path class="d51oq3brf wm-a"/><circle class="spxfuabui wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:marigold"} {...others} />);
}

export default Component;
