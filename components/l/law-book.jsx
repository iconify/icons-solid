import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jhntpwo5b.css';
import '../../css/b/brqg84zhi.css';
import '../../css/i/inprv8oog.css';
import '../../css/x/xln2_pb3j.css';
import '../../css/v/v042rlx8w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jhntpwo5b"/><path class="brqg84zhi"/><line x1="7.75" x2="7.75" y1="2.75" y2="17.75"/><path class="inprv8oog"/><circle class="xln2_pb3j"/><path class="v042rlx8w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:law-book"} {...others} />);
}

export default Component;
