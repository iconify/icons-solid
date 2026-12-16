import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/sj_b_78cj.css';
import '../../css/g/g_gv8vbuq.css';
import '../../css/e/eun-8vn4n.css';
import '../../css/i/i_rf3zbif.css';
import '../../css/e/el-8habpy.css';
import '../../css/c/ch2kvc1bp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="sj_b_78cj wm-shadow"/><path class="g_gv8vbuq wm-shadow"/><path class="eun-8vn4n"/><path class="i_rf3zbif"/><path class="el-8habpy"/><path class="ch2kvc1bp wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:banknote-arrow-up"} {...others} />);
}

export default Component;
