import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/c7lz8l7bm.css';
import '../../css/z/zwunpibxg.css';
import '../../css/a/aczb_7zgg.css';
import '../../css/r/rqxks7bqb.css';
import '../../css/w/wuk_vkb2g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="c7lz8l7bm wm-shadow"/><path class="wm-shadow zwunpibxg"/><path class="aczb_7zgg"/><path class="rqxks7bqb"/><path class="wuk_vkb2g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:microwave"} {...others} />);
}

export default Component;
