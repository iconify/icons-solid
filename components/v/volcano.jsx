import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gc-u68bpq.css';
import '../../css/t/tgpz0rbop.css';
import '../../css/e/edvqwl5kp.css';
import '../../css/i/ivk24ubui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gc-u68bpq"/><path class="tgpz0rbop"/><path class="edvqwl5kp"/><path class="ivk24ubui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:volcano"} {...others} />);
}

export default Component;
