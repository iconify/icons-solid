import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/a9uarxbvm.css';
import '../../css/w/ww5ok4bvg.css';
import '../../css/f/fgja-cb9z.css';
import '../../css/j/jasib-sek.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="a9uarxbvm"/><path class="wm-shadow ww5ok4bvg"/><path class="fgja-cb9z"/><path class="jasib-sek wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:signal-high-engrave"} {...others} />);
}

export default Component;
