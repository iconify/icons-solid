import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/iklt5abmc.css';
import '../../css/j/jb4b8-pga.css';
import '../../css/x/xr63oabhf.css';
import '../../css/z/zof6ecbwg.css';
import '../../css/c/chudvl4gl.css';
import '../../css/v/vjr8b9jwh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="iklt5abmc"/><path class="jb4b8-pga"/><path class="wm-shine xr63oabhf"/><path class="wm-k zof6ecbwg"/><path class="chudvl4gl wm-a"/><path class="vjr8b9jwh wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:shield-user"} {...others} />);
}

export default Component;
