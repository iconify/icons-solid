import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m0kgu3iqp.css';
import '../../css/f/f-b11bs3n.css';
import '../../css/l/lrj14zynt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m0kgu3iqp"/><path class="f-b11bs3n"/><path class="lrj14zynt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3dcube"} {...others} />);
}

export default Component;
