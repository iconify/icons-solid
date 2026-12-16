import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/m4eu-6fkr.css';
import '../../css/r/rnk1-gbts.css';
import '../../css/a/a4s-mof0t.css';
import '../../css/w/wrs5gzzug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="m4eu-6fkr wm-shadow"/><path class="rnk1-gbts wm-shadow"/><path class="a4s-mof0t"/><path class="wrs5gzzug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:sun-snow"} {...others} />);
}

export default Component;
