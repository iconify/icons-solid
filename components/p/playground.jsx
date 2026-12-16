import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hjzu79gyc.css';
import '../../css/i/iod16yb5i.css';
import '../../css/h/h2il_rb4w.css';
import '../../css/t/thtzjiv3x.css';
import '../../css/r/ry7n5nb5h.css';
import '../../css/z/z73urgh9x.css';
import '../../css/i/i1oyhbbdr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hjzu79gyc wm-shadow"/><path class="iod16yb5i wm-k"/><path class="h2il_rb4w wm-k"/><path class="thtzjiv3x wm-k"/><path class="ry7n5nb5h wm-k"/><path class="wm-k z73urgh9x"/><path class="i1oyhbbdr wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:playground"} {...others} />);
}

export default Component;
