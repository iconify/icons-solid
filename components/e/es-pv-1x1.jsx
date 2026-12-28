import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wksup-1_p.css';
import '../../css/c/c5w9cl8_m.css';
import '../../css/s/snf147bkp.css';
import '../../css/a/azmd03bcw.css';
import '../../css/r/ray1eqb8c.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="wksup-1_p"/><path class="c5w9cl8_m"/><path class="snf147bkp"/><path class="azmd03bcw"/><path class="ray1eqb8c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:es-pv-1x1"} {...others} />);
}

export default Component;
