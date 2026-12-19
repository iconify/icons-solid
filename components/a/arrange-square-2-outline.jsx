import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/y/yt46v8bst.css';
import '../../css/u/ulrq0yb_j.css';
import '../../css/u/uqif7xbqk.css';
import '../../css/z/zplnd5u9j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="yt46v8bst"/><path class="ulrq0yb_j"/><path class="uqif7xbqk"/><path class="zplnd5u9j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrange-square-2-outline"} {...others} />);
}

export default Component;
