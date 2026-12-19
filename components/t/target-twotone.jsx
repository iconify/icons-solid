import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hplwf0ofs.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/d/dtokaqfhl.css';
import '../../css/d/det241qwk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="hplwf0ofs"/><g class="n52mgrb1s"><path class="dtokaqfhl"/><path class="det241qwk"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:target-twotone"} {...others} />);
}

export default Component;
