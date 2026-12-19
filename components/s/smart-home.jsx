import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l_sq-m28l.css';
import '../../css/p/pc60mpb-p.css';
import '../../css/e/e8xzpy16i.css';
import '../../css/w/wx07gjntp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l_sq-m28l"/><path class="pc60mpb-p"/><path class="e8xzpy16i"/><path class="wx07gjntp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smart-home"} {...others} />);
}

export default Component;
