import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/kj7yn7brs.css';
import '../../css/h/he7cpnbxn.css';
import '../../css/b/b_6ez9u7f.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG7zV5OO8E" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kj7yn7brs"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="he7cpnbxn"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b_6ez9u7f"/></g></mask><rect mask="url(#SVG7zV5OO8E)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-left-from-line-filled"} {...others} />);
}

export default Component;
