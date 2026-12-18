import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jvdv5swju.css';
import '../../css/y/y3g07kf4k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jvdv5swju"/><path class="y3g07kf4k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:copyright"} {...others} />);
}

export default Component;
