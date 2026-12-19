import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/axoimmbrt.css';
import '../../css/o/oh4mirbli.css';
import '../../css/o/o77615sih.css';
import '../../css/r/r05sl3b2b.css';
import '../../css/k/kogwo5buu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="axoimmbrt"/><path class="oh4mirbli"/><path class="o77615sih"/><path class="r05sl3b2b"/><path class="kogwo5buu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:radar-security-twotone"} {...others} />);
}

export default Component;
