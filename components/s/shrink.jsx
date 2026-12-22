import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/x9l_b-b0h.css';
import '../../css/y/yiqu-pbcs.css';
import '../../css/p/pfwiwtc2t.css';
import '../../css/z/z3boeubnq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="x9l_b-b0h"/><path class="yiqu-pbcs"/><path class="pfwiwtc2t"/><path class="z3boeubnq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:shrink"} {...others} />);
}

export default Component;
