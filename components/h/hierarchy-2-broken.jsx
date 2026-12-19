import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m9yu2wbeu.css';
import '../../css/z/z_isfdciy.css';
import '../../css/e/el3xd7brk.css';
import '../../css/m/mvx2gt37q.css';
import '../../css/c/cv49qe4rb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m9yu2wbeu"/><path class="z_isfdciy"/><path class="el3xd7brk"/><path class="mvx2gt37q"/><path class="cv49qe4rb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-2-broken"} {...others} />);
}

export default Component;
