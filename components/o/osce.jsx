import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/m/mm_wv7bbg.css';
import '../../css/w/wcksjbkxl.css';
import '../../css/f/f15t5tvac.css';
import '../../css/v/vx04aabqh.css';
import '../../css/d/dh7h0lb8n.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="mm_wv7bbg"/><path class="wcksjbkxl"/><path class="f15t5tvac"/><path class="vx04aabqh"/><path class="dh7h0lb8n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:osce"} {...others} />);
}

export default Component;
