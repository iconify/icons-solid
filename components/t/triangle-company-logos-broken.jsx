import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qjomcnbwj.css';
import '../../css/m/mq-72wbdu.css';
import '../../css/p/poxzp7yng.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="qjomcnbwj"/><path class="mq-72wbdu"/><path class="poxzp7yng"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:triangle-company-logos-broken"} {...others} />);
}

export default Component;
