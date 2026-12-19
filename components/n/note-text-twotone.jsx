import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/tyefmdbgl.css';
import '../../css/m/mupbi1png.css';
import '../../css/d/d7z-amxeo.css';
import '../../css/v/v4rzcwbxz.css';
import '../../css/q/qym_xacer.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="tyefmdbgl"/><path class="mupbi1png"/><path class="d7z-amxeo"/><path class="v4rzcwbxz"/><path class="qym_xacer"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-text-twotone"} {...others} />);
}

export default Component;
