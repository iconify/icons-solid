import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fa3y4uwvm.css';
import '../../css/l/laam58bpi.css';
import '../../css/p/p26ph-bxd.css';
import '../../css/o/omn6kn7-y.css';
import '../../css/h/hwbuejbjm.css';
import '../../css/g/gyh2e5buj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fa3y4uwvm"/><path class="laam58bpi"/><path class="p26ph-bxd"/><path class="omn6kn7-y"/><path class="hwbuejbjm"/><path class="gyh2e5buj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microphone-slash-twotone"} {...others} />);
}

export default Component;
