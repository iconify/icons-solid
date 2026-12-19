import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gp7nbsbue.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/j/jxcpx0bqw.css';
import '../../css/s/s5knvpbpr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gp7nbsbue"/><g class="n52mgrb1s"><path class="jxcpx0bqw"/><path class="s5knvpbpr"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:logout-2-twotone"} {...others} />);
}

export default Component;
