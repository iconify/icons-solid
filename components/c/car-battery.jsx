import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uz8na6b4z.css';
import '../../css/s/slk4sp16n.css';
import '../../css/d/dicainbtc.css';
import '../../css/y/y-w2xccvc.css';
import '../../css/u/u-_5ng7kl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uz8na6b4z"/><path class="slk4sp16n"/><path class="dicainbtc"/><path class="y-w2xccvc"/><path class="u-_5ng7kl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:car-battery"} {...others} />);
}

export default Component;
