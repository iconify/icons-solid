import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tau6fcbzn.css';
import '../../css/q/qu35-sbpf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tau6fcbzn"/><path class="qu35-sbpf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:check-circle-broken"} {...others} />);
}

export default Component;
