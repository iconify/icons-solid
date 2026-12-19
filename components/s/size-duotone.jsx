import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/o-5sejajk.css';
import '../../css/x/xgbafmufn.css';
import '../../css/w/w9j00dbdb.css';
import '../../css/w/w0eleudel.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="o-5sejajk"/><path class="xgbafmufn"/></g><path class="w9j00dbdb"/><path class="w0eleudel"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:size-duotone"} {...others} />);
}

export default Component;
