import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xmvx9bbmd.css';
import '../../css/k/k_pyrq3fk.css';
import '../../css/m/m_uwr6bsp.css';
import '../../css/z/z0lsbhbsx.css';
import '../../css/e/ez4c289mz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xmvx9bbmd"/><path class="k_pyrq3fk"/><path class="m_uwr6bsp"/><path class="z0lsbhbsx"/><path class="ez4c289mz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:command-twotone"} {...others} />);
}

export default Component;
