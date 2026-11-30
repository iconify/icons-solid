import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r4cnfx6ik.css';
import '../../css/l/ltdjzkb0f.css';
import '../../css/r/rc20j6byk.css';
import '../../css/z/zj5-oobfa.css';
import '../../css/j/jn24arf4i.css';
import '../../css/m/mvm7r4bea.css';
import '../../css/y/yd9az-bht.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="r4cnfx6ik"/><path class="ltdjzkb0f"/><path class="rc20j6byk"/><path class="zj5-oobfa"/><path class="r4cnfx6ik"/><path class="jn24arf4i"/><path class="mvm7r4bea"/><path class="yd9az-bht"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:notepad-duotone"} {...others} />);
}

export default Component;
