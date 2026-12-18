import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j_hoqzhsg.css';
import '../../css/n/n90jsubdp.css';
import '../../css/e/ez-0vibuq.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j_hoqzhsg"/><path class="n90jsubdp"/><circle class="ez-0vibuq"/><path class="hgmq58j-w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:banknote-check"} {...others} />);
}

export default Component;
