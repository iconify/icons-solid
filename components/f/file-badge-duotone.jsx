import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/noorngb2n.css';
import '../../css/d/dq31nxbko.css';
import '../../css/i/ie1i99bwi.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/j/jvo6nabch.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="noorngb2n"/><path class="dq31nxbko"/><path class="ie1i99bwi"/><path class="boz1ay-3b"/><path class="jvo6nabch"/><path class="dq31nxbko"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-badge-duotone"} {...others} />);
}

export default Component;
