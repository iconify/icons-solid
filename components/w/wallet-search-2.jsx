import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/ljvcudurg.css';
import '../../css/q/q4kakhtyq.css';
import '../../css/f/fwg__4nsy.css';
import '../../css/e/et_lmzo7b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ljvcudurg"/><path class="q4kakhtyq"/><path class="fwg__4nsy"/><path class="et_lmzo7b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wallet-search-2"} {...others} />);
}

export default Component;
