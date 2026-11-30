import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s0n3i2bjr.css';
import '../../css/y/yv4uhyixz.css';
import '../../css/a/aewp4ws4z.css';
import '../../css/d/dw617o57z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="s0n3i2bjr"/><path class="yv4uhyixz"/><path class="aewp4ws4z"/><path class="dw617o57z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:globe-lock"} {...others} />);
}

export default Component;
