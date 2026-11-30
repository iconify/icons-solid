import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mukg8_p_f.css';
import '../../css/a/altigucky.css';
import '../../css/z/zw7neqrrr.css';
import '../../css/j/jnea9viis.css';
import '../../css/s/smhoswbwd.css';
import '../../css/o/o_9bg2b9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mukg8_p_f"/><path class="altigucky"/><path class="zw7neqrrr"/><path class="jnea9viis"/><path class="smhoswbwd"/><path class="o_9bg2b9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:check-line-duotone"} {...others} />);
}

export default Component;
