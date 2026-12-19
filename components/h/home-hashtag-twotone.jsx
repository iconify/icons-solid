import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m-c6nlbiz.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/pwd56nvnv.css';
import '../../css/l/lil8b2mzo.css';
import '../../css/g/g61emccqb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m-c6nlbiz"/><g class="n52mgrb1s"><path class="pwd56nvnv"/><path class="lil8b2mzo"/><path class="g61emccqb"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-hashtag-twotone"} {...others} />);
}

export default Component;
