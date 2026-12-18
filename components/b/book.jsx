import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/t7lvvnbav.css';
import '../../css/k/kkk5zsb_b.css';
import '../../css/s/sy7ir0ctu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="t7lvvnbav"/><path class="kkk5zsb_b"/><path class="sy7ir0ctu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:book"} {...others} />);
}

export default Component;
