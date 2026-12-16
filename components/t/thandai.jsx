import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/bt1acsb7d.css';
import '../../css/t/tbsicylxw.css';
import '../../css/o/oeqctpbpt.css';
import '../../css/g/gsy--gkad.css';
import '../../css/y/ycep04bia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="bt1acsb7d wm-shadow"/><path class="tbsicylxw wm-shadow"/><path class="oeqctpbpt"/><path class="gsy--gkad"/><path class="ycep04bia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:thandai"} {...others} />);
}

export default Component;
