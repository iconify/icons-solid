import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lreo8zb0a.css';
import '../../css/e/eh8jiw0sa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lreo8zb0a"/><path class="eh8jiw0sa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ferris-wheel"} {...others} />);
}

export default Component;
