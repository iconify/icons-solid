import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/e/eolnkel8b.css';
import '../../css/f/fyakpacbd.css';
import '../../css/b/b-dpkccah.css';
import '../../css/l/lop35yp0d.css';
import '../../css/o/o_t79xbzt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="eolnkel8b wm-shadow"/><path class="fyakpacbd wm-shadow"/><path class="b-dpkccah wm-shadow"/><path class="lop35yp0d wm-a"/><path class="o_t79xbzt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:north-star"} {...others} />);
}

export default Component;
