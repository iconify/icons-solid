import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rk52v8l5q.css';
import '../../css/z/z0x44yblq.css';
import '../../css/g/g-1e1luwc.css';
import '../../css/f/f9hpy7buz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="rk52v8l5q"/><path class="z0x44yblq"/><path class="g-1e1luwc"/><path class="f9hpy7buz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tv-2"} {...others} />);
}

export default Component;
