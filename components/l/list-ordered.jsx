import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a8j_m40hv.css';
import '../../css/g/g9c4ykb9u.css';
import '../../css/e/e8id81bnf.css';
import '../../css/w/wiah0xioe.css';
import '../../css/w/wxbirrbnk.css';
import '../../css/s/s6c6-zb6i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="a8j_m40hv"/><path class="g9c4ykb9u"/><path class="e8id81bnf"/><path class="wiah0xioe"/><path class="wxbirrbnk"/><path class="s6c6-zb6i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:list-ordered"} {...others} />);
}

export default Component;
