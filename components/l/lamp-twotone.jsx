import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/re1pusbgh.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/d/dza1onb6k.css';
import '../../css/s/segu169pg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="re1pusbgh"/><g class="n52mgrb1s"><path class="dza1onb6k"/><path class="segu169pg"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lamp-twotone"} {...others} />);
}

export default Component;
