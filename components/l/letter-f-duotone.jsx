import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jru2u_b2g.css';
import '../../css/y/y5_kacbcx.css';
import '../../css/y/ydinxmf-y.css';
import '../../css/g/gwg89pbgq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jru2u_b2g"/><path class="y5_kacbcx"/><path class="ydinxmf-y"/><path class="gwg89pbgq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:letter-f-duotone"} {...others} />);
}

export default Component;
