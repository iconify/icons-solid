import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/o8i01xbxz.css';
import '../../css/p/pfv4isacv.css';
import '../../css/l/lu5gijbri.css';
import '../../css/h/h-2cdkb6k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="o8i01xbxz"/><path class="pfv4isacv"/><path class="lu5gijbri"/><path class="h-2cdkb6k"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-1-twotone"} {...others} />);
}

export default Component;
