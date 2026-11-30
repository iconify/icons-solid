import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cqjsigbup.css';
import '../../css/s/srb-6mbkb.css';
import '../../css/i/ixee8hbiw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cqjsigbup"/><path class="srb-6mbkb"/><path class="ixee8hbiw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fishing-hook"} {...others} />);
}

export default Component;
