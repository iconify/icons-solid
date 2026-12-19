import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rm7ym-bwg.css';
import '../../css/t/tndbyi7jb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rm7ym-bwg"/><path class="tndbyi7jb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:coupon-heart"} {...others} />);
}

export default Component;
