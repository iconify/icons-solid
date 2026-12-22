import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/c3pgnbc2n.css';
import '../../css/q/qfca6vgcc.css';
import '../../css/l/le782da9d.css';
import '../../css/g/gxduqsb8l.css';
import '../../css/f/fk4pcib3x.css';
import '../../css/q/qoz4heiop.css';
import '../../css/a/a_hnlpbuu.css';
import '../../css/h/hk1_92wio.css';
import '../../css/x/xfpa5z_yj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="c3pgnbc2n"/><path class="qfca6vgcc"/><path class="le782da9d"/><path class="gxduqsb8l"/><path class="fk4pcib3x"/><path class="qoz4heiop"/><path class="a_hnlpbuu"/><path class="hk1_92wio"/><path class="xfpa5z_yj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-clock"} {...others} />);
}

export default Component;
