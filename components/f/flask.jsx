import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xruan_b7w.css';
import '../../css/h/h_yp96b9h.css';
import '../../css/m/my9v_2bjn.css';
import '../../css/f/fi8amb8qw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xruan_b7w"/><path class="h_yp96b9h"/><path class="my9v_2bjn"/><path class="fi8amb8qw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flask"} {...others} />);
}

export default Component;
