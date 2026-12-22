import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/igop85bke.css';
import '../../css/c/c8wgeybks.css';
import '../../css/v/vlm2vvbto.css';
import '../../css/h/h7ubydxwg.css';
import '../../css/p/paf68q_vh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="igop85bke"/><path class="c8wgeybks"/><path class="vlm2vvbto"/><path class="h7ubydxwg"/><path class="paf68q_vh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:list-ordered"} {...others} />);
}

export default Component;
