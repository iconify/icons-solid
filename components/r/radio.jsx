import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/z0bc_fbzy.css';
import '../../css/h/hsk86ueyx.css';
import '../../css/n/n6dgwgbrw.css';
import '../../css/n/nlipmcccj.css';
import '../../css/q/q08kq17fp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="z0bc_fbzy"/><path class="hsk86ueyx wm-shine"/><path class="n6dgwgbrw wm-k"/><path class="nlipmcccj wm-a"/><path class="q08kq17fp wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:radio"} {...others} />);
}

export default Component;
