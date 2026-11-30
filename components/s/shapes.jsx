import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lhnpmgb_l.css';
import '../../css/s/s1uth4iip.css';
import '../../css/x/xy4nyy06v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lhnpmgb_l"/><path class="s1uth4iip"/><path class="xy4nyy06v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shapes"} {...others} />);
}

export default Component;
