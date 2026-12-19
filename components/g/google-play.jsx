import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/i9701bbnf.css';
import '../../css/u/urzi3xbvi.css';
import '../../css/a/a1dpacbuc.css';
import '../../css/s/s6zs1gg5f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="i9701bbnf"/><path class="urzi3xbvi"/><path class="a1dpacbuc"/><path class="s6zs1gg5f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:google-play"} {...others} />);
}

export default Component;
