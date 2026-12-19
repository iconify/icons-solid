import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kpecp7b3s.css';
import '../../css/q/q-jwohbwn.css';
import '../../css/h/h21q5dyek.css';
import '../../css/v/vam109ntn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kpecp7b3s"/><path class="q-jwohbwn"/><path class="h21q5dyek"/><path class="vam109ntn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mirroring-screen-twotone"} {...others} />);
}

export default Component;
