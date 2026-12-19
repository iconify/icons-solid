import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sdiqwlbrr.css';
import '../../css/s/s7jua8bsm.css';
import '../../css/t/tfwuovaqq.css';
import '../../css/q/q90hhj1yq.css';
import '../../css/p/pcfo8ubpk.css';
import '../../css/r/rxkx_g6tr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sdiqwlbrr"/><path class="s7jua8bsm"/><path class="tfwuovaqq"/><path class="q90hhj1yq"/><path class="pcfo8ubpk"/><path class="rxkx_g6tr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-programing-broken"} {...others} />);
}

export default Component;
