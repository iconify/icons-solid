import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/c/cpzc-_nnh.css';
import '../../css/g/gm1g0bbdw.css';
import '../../css/l/l7tz4wtzp.css';
import '../../css/l/le55sybqk.css';
import '../../css/o/odu51tbkx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="cpzc-_nnh"/><path class="gm1g0bbdw"/><path class="l7tz4wtzp"/><path class="le55sybqk"/><path class="odu51tbkx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:orbit-duotone"} {...others} />);
}

export default Component;
