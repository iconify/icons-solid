import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/e0wjdjbms.css';
import '../../css/c/c6cus3bfu.css';
import '../../css/r/r1lz8sbqe.css';
import '../../css/f/flvjb4byi.css';
import '../../css/c/ce4_fwbku.css';
import '../../css/e/epzw6wx-e.css';
import '../../css/a/aqufngb-w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="e0wjdjbms wm-k"/><path class="c6cus3bfu wm-a"/><path class="r1lz8sbqe wm-shadow"/><path class="flvjb4byi wm-a"/><path class="ce4_fwbku wm-k"/><path class="epzw6wx-e wm-a"/><path class="aqufngb-w wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:printer-check-engrave"} {...others} />);
}

export default Component;
