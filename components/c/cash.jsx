import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iuenogdrb.css';
import '../../css/c/ci_b5cbli.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/d/d31fz3s-p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iuenogdrb"/><path class="ci_b5cbli"/><path class="h7wqe9wcf"/><path class="d31fz3s-p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cash"} {...others} />);
}

export default Component;
