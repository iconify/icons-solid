import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c-jxl690u.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sg94m55cx.css';
import '../../css/g/g3b_g53zp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c-jxl690u secondary"/><g class="dt0cm9dhy primary"><path class="sg94m55cx"/><path class="g3b_g53zp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:crop-marks-duo"} {...others} />);
}

export default Component;
