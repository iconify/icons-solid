import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gv9j3f1ny.css';
import '../../css/b/bfaeoobfb.css';
import '../../css/y/ymq4gtb0t.css';
import '../../css/g/gyar64b7d.css';
import '../../css/s/ss8v7ubly.css';
import '../../css/h/hxg96gbci.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gv9j3f1ny"/><path class="bfaeoobfb"/><path class="ymq4gtb0t"/><path class="gyar64b7d"/><path class="ss8v7ubly"/><path class="hxg96gbci"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-tick-outline"} {...others} />);
}

export default Component;
