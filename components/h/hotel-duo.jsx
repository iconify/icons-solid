import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/ntcge79lp.css';
import '../../css/h/h-ww1sb0a.css';
import '../../css/d/dmiix0wwh.css';
import '../../css/b/bv-vceqgf.css';
import '../../css/y/y0px0vsqx.css';
import '../../css/f/fsnfx25hs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ntcge79lp"/><path class="h-ww1sb0a"/><path class="dmiix0wwh wm-deco"/><path class="bv-vceqgf wm-deco"/><path class="y0px0vsqx"/><path class="fsnfx25hs wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hotel-duo"} {...others} />);
}

export default Component;
