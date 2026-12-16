import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/v01r-ibls.css';
import '../../css/g/g2y9xyuai.css';
import '../../css/f/faoq-3lrw.css';
import '../../css/e/eyg50ybiy.css';
import '../../css/m/m7h878bbs.css';
import '../../css/f/f_2n8gbjg.css';
import '../../css/t/tj4sbcbxu.css';
import '../../css/r/rsjn-2ndt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="v01r-ibls wm-shadow"/><path class="g2y9xyuai wm-s"/><path class="faoq-3lrw wm-shadow"/><path class="eyg50ybiy"/><path class="m7h878bbs"/><path class="f_2n8gbjg wm-s"/><path class="tj4sbcbxu wm-s"/><path class="rsjn-2ndt wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:door-lock"} {...others} />);
}

export default Component;
