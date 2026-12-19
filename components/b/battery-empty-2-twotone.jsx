import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xtaeqzboq.css';
import '../../css/s/sa_ppxb3l.css';
import '../../css/m/mrcs0_b-i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xtaeqzboq"/><path class="sa_ppxb3l"/><path class="mrcs0_b-i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-empty-2-twotone"} {...others} />);
}

export default Component;
