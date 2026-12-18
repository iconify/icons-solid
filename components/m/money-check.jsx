import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ewqzovghn.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/r/ruhns1b5h.css';
import '../../css/k/kev74fb5c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ewqzovghn"/><path class="h7wqe9wcf"/><path class="ruhns1b5h"/><path class="kev74fb5c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:money-check"} {...others} />);
}

export default Component;
