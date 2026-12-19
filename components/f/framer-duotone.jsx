import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/q_j846bwf.css';
import '../../css/m/m_-jb44tf.css';
import '../../css/g/gx2ljvd8j.css';
import '../../css/d/d36tr_hqz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="q_j846bwf"/><path class="m_-jb44tf"/></g><path class="gx2ljvd8j"/><path class="d36tr_hqz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:framer-duotone"} {...others} />);
}

export default Component;
