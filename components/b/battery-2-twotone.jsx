import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sa_ppxb3l.css';
import '../../css/m/mrcs0_b-i.css';
import '../../css/e/eca2w2s8y.css';
import '../../css/x/xtaeqzboq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sa_ppxb3l"/><path class="mrcs0_b-i"/><path class="eca2w2s8y"/><path class="xtaeqzboq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-2-twotone"} {...others} />);
}

export default Component;
