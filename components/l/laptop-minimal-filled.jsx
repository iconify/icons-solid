import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tikd98e_a.css';
import '../../css/g/g5yevhbzo.css';
import '../../css/h/ho5z2rxiq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tikd98e_a"/><path class="g5yevhbzo"/><path class="ho5z2rxiq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:laptop-minimal-filled"} {...others} />);
}

export default Component;
