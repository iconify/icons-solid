import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/tyefmdbgl.css';
import '../../css/m/mupbi1png.css';
import '../../css/v/v_4g-34oy.css';
import '../../css/t/tuceyzbez.css';
import '../../css/m/mnad-m61t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="tyefmdbgl"/><path class="mupbi1png"/><path class="v_4g-34oy"/><path class="tuceyzbez"/><path class="mnad-m61t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-text-broken"} {...others} />);
}

export default Component;
