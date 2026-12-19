import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fgmj0ub3e.css';
import '../../css/s/sy5vvlbuu.css';
import '../../css/q/qkrtrqibz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fgmj0ub3e"/><path class="sy5vvlbuu"/><path class="qkrtrqibz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lamp-charge-broken"} {...others} />);
}

export default Component;
