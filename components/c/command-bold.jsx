import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s1ybkfb5p.css';
import '../../css/z/z8jy6yjjg.css';
import '../../css/z/zzzptnb8s.css';
import '../../css/i/is5ov4bzz.css';
import '../../css/l/l5avwgb3g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="s1ybkfb5p"/><path class="z8jy6yjjg"/><path class="zzzptnb8s"/><path class="is5ov4bzz"/><path class="l5avwgb3g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:command-bold"} {...others} />);
}

export default Component;
