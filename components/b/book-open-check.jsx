import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/r_owtqs-y.css';
import '../../css/p/poqpdqj0e.css';
import '../../css/v/v4jrhgb-r.css';
import '../../css/s/sanuifb_j.css';
import '../../css/l/lel6ky4-e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="r_owtqs-y wm-shadow"/><path class="poqpdqj0e wm-shadow"/><path class="v4jrhgb-r"/><path class="sanuifb_j"/><path class="lel6ky4-e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:book-open-check"} {...others} />);
}

export default Component;
