import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gfr1rm-db.css';
import '../../css/u/utt58obli.css';
import '../../css/n/nypj46lqq.css';
import '../../css/y/y5l7t0b3v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="gfr1rm-db wm-shadow"/><path class="utt58obli wm-shadow"/><path class="nypj46lqq"/><path class="y5l7t0b3v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:sliders-horizontal"} {...others} />);
}

export default Component;
