import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rmvm2lobb.css';
import '../../css/f/fq0hmpn9u.css';
import '../../css/o/o8g4bbt7q.css';
import '../../css/v/vfdt-yb0m.css';
import '../../css/h/hqojy3bvr.css';
import '../../css/j/j631nrb9e.css';
import '../../css/i/ik3jcmb1r.css';
import '../../css/h/hge81qrfb.css';
import '../../css/r/rhx62tbyr.css';
import '../../css/r/ry-77ab8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="rmvm2lobb wm-shadow"/><path class="fq0hmpn9u wm-shadow"/><path class="o8g4bbt7q"/><path class="vfdt-yb0m"/><path class="hqojy3bvr"/><path class="j631nrb9e"/><path class="ik3jcmb1r"/><path class="hge81qrfb wm-shine"/><path class="rhx62tbyr wm-shine"/><path class="ry-77ab8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:list-start"} {...others} />);
}

export default Component;
