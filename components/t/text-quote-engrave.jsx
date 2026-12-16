import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/a7u4-hb7z.css';
import '../../css/j/jds3qcckd.css';
import '../../css/z/z4aesu41i.css';
import '../../css/x/xlpj3sb5t.css';
import '../../css/n/nkim8cbjd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="a7u4-hb7z wm-k"/><path class="jds3qcckd wm-a"/><path class="wm-shadow z4aesu41i"/><path class="wm-k xlpj3sb5t"/><path class="nkim8cbjd wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:text-quote-engrave"} {...others} />);
}

export default Component;
