import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/uwkuqib0r.css';
import '../../css/r/r_i4qlbgu.css';
import '../../css/h/h9r1lhbox.css';
import '../../css/h/h6qwt7bit.css';
import '../../css/a/a7bh-152p.css';
import '../../css/b/bgm-umbyn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="uwkuqib0r wm-k"/><path class="r_i4qlbgu wm-a"/><path class="h9r1lhbox wm-shadow"/><path class="h6qwt7bit wm-a"/><path class="a7bh-152p wm-k"/><path class="bgm-umbyn wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:drafting-compass-engrave"} {...others} />);
}

export default Component;
