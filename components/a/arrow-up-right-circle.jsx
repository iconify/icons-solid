import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/ha_gvac0t.css';
import '../../css/k/k9payvjmx.css';
import '../../css/u/ud0h2bbpm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ha_gvac0t"/><path class="k9payvjmx"/><path class="ud0h2bbpm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-up-right-circle"} {...others} />);
}

export default Component;
