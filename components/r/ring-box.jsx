import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/erdy-0zxi.css';
import '../../css/p/ppz0qqa4c.css';
import '../../css/h/hy86wvzjc.css';
import '../../css/b/bbr3vl6il.css';
import '../../css/o/ojboycc5c.css';
import '../../css/r/rqwvwzbja.css';
import '../../css/r/rkp19pb5r.css';
import '../../css/p/pajj6sr9s.css';
import '../../css/u/up6qf16lz.css';
import '../../css/u/utb5cbcoc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="erdy-0zxi wm-shadow"/><path class="ppz0qqa4c wm-s"/><path class="hy86wvzjc wm-shadow"/><path class="bbr3vl6il"/><path class="ojboycc5c"/><path class="rqwvwzbja"/><path class="rkp19pb5r"/><path class="pajj6sr9s wm-s"/><path class="up6qf16lz wm-s"/><path class="utb5cbcoc wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:ring-box"} {...others} />);
}

export default Component;
