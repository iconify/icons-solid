import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ypxqh_0gw.css';
import '../../css/j/jao6ji69r.css';
import '../../css/f/f5_6rp0ap.css';
import '../../css/p/pu_3dqbwq.css';
import '../../css/z/z_-ss7bdv.css';
import '../../css/f/futrzuzcu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ypxqh_0gw"/><path class="jao6ji69r"/><path class="f5_6rp0ap"/><path class="pu_3dqbwq"/><path class="z_-ss7bdv"/><path class="futrzuzcu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:waves-duotone"} {...others} />);
}

export default Component;
