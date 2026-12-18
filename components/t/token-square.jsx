import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vtv5-0jlx.css';
import '../../css/z/zwl8szhkw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vtv5-0jlx"/><path class="zwl8szhkw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:token-square"} {...others} />);
}

export default Component;
