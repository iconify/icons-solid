import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/zy8dmisas.css';
import '../../css/z/ziw749b0r.css';
import '../../css/t/t7hh2kbqw.css';
import '../../css/u/uo8mejy7p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow zy8dmisas"/><path class="wm-shadow ziw749b0r"/><path class="t7hh2kbqw"/><path class="uo8mejy7p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:water-balloon"} {...others} />);
}

export default Component;
