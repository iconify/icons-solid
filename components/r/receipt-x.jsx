import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c5-6_hbbw.css';
import '../../css/r/r7qp1ib_m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c5-6_hbbw"/><path class="r7qp1ib_m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:receipt-x"} {...others} />);
}

export default Component;
