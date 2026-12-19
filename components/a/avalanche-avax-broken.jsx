import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fyohemx9i.css';
import '../../css/q/qi7w6kbxt.css';
import '../../css/u/uvukslrpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fyohemx9i"/><path class="qi7w6kbxt"/><path class="uvukslrpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:avalanche-avax-broken"} {...others} />);
}

export default Component;
