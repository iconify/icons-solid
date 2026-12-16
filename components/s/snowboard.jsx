import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dv6322cnb.css';
import '../../css/u/usqn9wawj.css';
import '../../css/x/xy18y0i3u.css';
import '../../css/k/k-adh7b1t.css';
import '../../css/j/jt7af5blf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="dv6322cnb"/><path class="usqn9wawj wm-shine"/><path class="wm-k xy18y0i3u"/><path class="k-adh7b1t wm-a"/><path class="jt7af5blf wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:snowboard"} {...others} />);
}

export default Component;
