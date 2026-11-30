import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r3-t5q-4z.css';
import '../../css/h/h1eu6zbhx.css';
import '../../css/o/o253t3bxi.css';
import '../../css/m/m5_op_b3f.css';
import '../../css/q/qm_r6kbre.css';
import '../../css/g/gtsudurlh.css';
import '../../css/f/fi89fibvj.css';
import '../../css/j/jg5-otbxi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="r3-t5q-4z"/><path class="h1eu6zbhx"/><path class="o253t3bxi"/><path class="m5_op_b3f"/><path class="qm_r6kbre"/><path class="gtsudurlh"/><path class="fi89fibvj"/><path class="jg5-otbxi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hand-fist-duotone"} {...others} />);
}

export default Component;
