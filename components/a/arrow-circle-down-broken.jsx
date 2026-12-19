import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s-3azv0pr.css';
import '../../css/k/kpqbv5bae.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s-3azv0pr"/><path class="kpqbv5bae"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-circle-down-broken"} {...others} />);
}

export default Component;
