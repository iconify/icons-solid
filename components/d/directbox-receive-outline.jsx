import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jo-qaubfi.css';
import '../../css/s/szxhihcjn.css';
import '../../css/q/qk74oyv-z.css';
import '../../css/g/gicb3z31r.css';
import '../../css/m/m6m4vhwgi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jo-qaubfi"/><path class="szxhihcjn"/><path class="qk74oyv-z"/><path class="gicb3z31r"/><path class="m6m4vhwgi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-receive-outline"} {...others} />);
}

export default Component;
