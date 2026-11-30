import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bas14f_tk.css';
import '../../css/c/cdpy-g2zn.css';
import '../../css/w/w7ev3oimy.css';
import '../../css/k/ko7lh34kr.css';
import '../../css/z/zqasetbig.css';
import '../../css/w/wpx12t7gl.css';
import '../../css/v/vajax-0mf.css';
import '../../css/i/isegtkbbj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bas14f_tk"/><path class="cdpy-g2zn"/><path class="w7ev3oimy"/><path class="ko7lh34kr"/><path class="zqasetbig"/><path class="wpx12t7gl"/><path class="vajax-0mf"/><path class="isegtkbbj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-column-increasing-duotone"} {...others} />);
}

export default Component;
