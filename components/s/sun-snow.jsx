import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y4edlk8up.css';
import '../../css/a/a37de9bng.css';
import '../../css/s/s8otp9tmg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><circle class="wm-k y4edlk8up"/><path class="a37de9bng wm-k"/><path class="s8otp9tmg wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:sun-snow"} {...others} />);
}

export default Component;
