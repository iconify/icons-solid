import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xgn16wiol.css';
import '../../css/j/jc7cpuudq.css';
import '../../css/f/fjsbszt2m.css';
import '../../css/v/vgdfj-0zd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xgn16wiol"/><path class="jc7cpuudq"/><path class="fjsbszt2m"/><path class="vgdfj-0zd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:recovery-convert-outline"} {...others} />);
}

export default Component;
