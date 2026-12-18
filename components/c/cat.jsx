import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/c3-eqgbqb.css';
import '../../css/r/ro6-wbbpc.css';
import '../../css/t/t1bl74tyu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="c3-eqgbqb"/><path class="ro6-wbbpc"/><path class="t1bl74tyu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cat"} {...others} />);
}

export default Component;
