import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k4lh7-7na.css';
import '../../css/v/v8xm1dbcf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k4lh7-7na"/><path class="v8xm1dbcf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:power"} {...others} />);
}

export default Component;
