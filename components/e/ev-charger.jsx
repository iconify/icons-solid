import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rqv3qob5n.css';
import '../../css/x/xv79v9b_z.css';
import '../../css/b/b02lc6buo.css';
import '../../css/h/hp418zvdt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rqv3qob5n"/><path class="xv79v9b_z"/><path class="b02lc6buo"/><path class="hp418zvdt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ev-charger"} {...others} />);
}

export default Component;
