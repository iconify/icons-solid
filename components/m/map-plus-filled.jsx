import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/k/kqah0fb1n.css';
import '../../css/u/u8jz3xbbl.css';
import '../../css/p/pikql1bwo.css';
import '../../css/c/cor5thp5x.css';
import '../../css/e/e68h271iz.css';
import '../../css/o/ogac021hk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGbdMNKcsX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="kqah0fb1n"/><path class="u8jz3xbbl"/></mask><g mask="url(#SVGbdMNKcsX)"><path class="pikql1bwo"/></g><path class="cor5thp5x"/><path class="e68h271iz"/><path class="ogac021hk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:map-plus-filled"} {...others} />);
}

export default Component;
