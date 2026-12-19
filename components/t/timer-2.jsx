import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/togecyd6e.css';
import '../../css/e/evd_udn_h.css';
import '../../css/b/bz_gadczn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="togecyd6e"/><path class="evd_udn_h"/><path class="bz_gadczn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:timer-2"} {...others} />);
}

export default Component;
