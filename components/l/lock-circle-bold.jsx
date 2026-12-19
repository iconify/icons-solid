import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b9e54f3pf.css';
import '../../css/y/ybn7njb8u.css';
import '../../css/t/t9kw64bek.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="b9e54f3pf"/><path class="ybn7njb8u"/><path class="t9kw64bek"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lock-circle-bold"} {...others} />);
}

export default Component;
