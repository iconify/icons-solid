import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z2cu1n7fz.css';
import '../../css/x/x9ahn40kq.css';
import '../../css/i/ivr-l3qlq.css';
import '../../css/k/kj59tk9ud.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="z2cu1n7fz"/><path class="z2cu1n7fz"/><path class="x9ahn40kq"/><path class="ivr-l3qlq"/><path class="kj59tk9ud"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:form-input-duotone"} {...others} />);
}

export default Component;
