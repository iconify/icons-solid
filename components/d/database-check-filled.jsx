import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/q/ql9w4rbqj.css';
import '../../css/c/c-xjqg92t.css';
import '../../css/w/wj-sklbxy.css';
import '../../css/i/ijrtv7bgq.css';
import '../../css/a/apiw5qbyf.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGUQDYRb2P" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ql9w4rbqj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c-xjqg92t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wj-sklbxy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ijrtv7bgq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="apiw5qbyf"/></g></mask><rect mask="url(#SVGUQDYRb2P)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:database-check-filled"} {...others} />);
}

export default Component;
