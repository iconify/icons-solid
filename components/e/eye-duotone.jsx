import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mvv_gchap.css';
import '../../css/h/hnggdwb2f.css';
import '../../css/v/v5_-bdbfj.css';
import '../../css/h/ha0374ajg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mvv_gchap"/><path class="hnggdwb2f"/></g><path class="v5_-bdbfj"/><path class="ha0374ajg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eye-duotone"} {...others} />);
}

export default Component;
