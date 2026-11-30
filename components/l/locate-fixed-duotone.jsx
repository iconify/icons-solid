import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wuovuxbsi.css';
import '../../css/q/qkwdj_b1h.css';
import '../../css/k/k7ck5w40o.css';
import '../../css/c/c7vvoc43a.css';
import '../../css/b/bmb184bsy.css';
import '../../css/l/l7tz4wtzp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wuovuxbsi"/><path class="qkwdj_b1h"/><path class="k7ck5w40o"/><path class="c7vvoc43a"/><path class="bmb184bsy"/><path class="wuovuxbsi"/><path class="l7tz4wtzp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:locate-fixed-duotone"} {...others} />);
}

export default Component;
