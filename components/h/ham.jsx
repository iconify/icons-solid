import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gpo_wmbmw.css';
import '../../css/j/j0752d_cv.css';
import '../../css/d/d2d7eib7a.css';
import '../../css/u/u_6k28bys.css';
import '../../css/g/gt2wkqv_d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="gpo_wmbmw wm-shadow"/><path class="j0752d_cv wm-shadow"/><path class="d2d7eib7a"/><path class="u_6k28bys"/><path class="gt2wkqv_d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:ham"} {...others} />);
}

export default Component;
