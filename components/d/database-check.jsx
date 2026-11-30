import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/ql9w4rbqj.css';
import '../../css/c/c-xjqg92t.css';
import '../../css/w/wj-sklbxy.css';
import '../../css/i/ijrtv7bgq.css';
import '../../css/a/apiw5qbyf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ql9w4rbqj"/><path class="c-xjqg92t"/><path class="wj-sklbxy"/><path class="ijrtv7bgq"/><path class="apiw5qbyf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:database-check"} {...others} />);
}

export default Component;
