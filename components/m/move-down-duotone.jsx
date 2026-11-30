import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yk7nm0bjv.css';
import '../../css/r/rqk6dgk1s.css';
import '../../css/u/u9hd6x-ea.css';
import '../../css/d/dxon-mtqm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yk7nm0bjv"/><path class="rqk6dgk1s"/><path class="u9hd6x-ea"/><path class="dxon-mtqm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:move-down-duotone"} {...others} />);
}

export default Component;
