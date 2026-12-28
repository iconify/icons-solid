import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iwjc4wwhe.css';
import '../../css/q/q2r7mbbay.css';
import '../../css/d/dsj0e2bky.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="iwjc4wwhe"/><path class="q2r7mbbay"/><path class="dsj0e2bky"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:clipboard-clock"} {...others} />);
}

export default Component;
