import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/jd6hmzova.css';
import '../../css/i/ihusxxbip.css';
import '../../css/e/e17jpf05w.css';
import '../../css/y/yp7ga6bwc.css';
import '../../css/r/rmmj-h-hs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="jd6hmzova"/><path class="ihusxxbip"/></g><path class="e17jpf05w"/><path class="yp7ga6bwc"/><path class="rmmj-h-hs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-search-duotone"} {...others} />);
}

export default Component;
