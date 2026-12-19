import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/excmjgb9t.css';
import '../../css/c/cokaj3jns.css';
import '../../css/j/jf_9jkb1e.css';
import '../../css/f/fkz6-_oym.css';
import '../../css/l/l_3oknbqh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="excmjgb9t"/><path class="cokaj3jns"/><path class="jf_9jkb1e"/><path class="fkz6-_oym"/><path class="l_3oknbqh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:blend-2-outline"} {...others} />);
}

export default Component;
