import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gqsl1dt8p.css';
import '../../css/v/vbclo2b2a.css';
import '../../css/n/nevnwm4_g.css';
import '../../css/s/s4je3_bof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gqsl1dt8p"/><path class="vbclo2b2a"/><path class="nevnwm4_g"/><path class="s4je3_bof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wallet-check"} {...others} />);
}

export default Component;
