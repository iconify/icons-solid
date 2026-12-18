import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hrj-_jxvv.css';
import '../../css/n/n7lqjhl3e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hrj-_jxvv"/><path class="n7lqjhl3e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:text-underline"} {...others} />);
}

export default Component;
