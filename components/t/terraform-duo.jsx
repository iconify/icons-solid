import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gsr6d2bxb.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uw25q2bnw.css';
import '../../css/t/ts3j59bli.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gsr6d2bxb secondary"/><g class="dt0cm9dhy primary"><path class="uw25q2bnw"/><path class="ts3j59bli"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:terraform-duo"} {...others} />);
}

export default Component;
