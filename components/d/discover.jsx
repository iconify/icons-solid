import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/auw-4hbir.css';
import '../../css/a/a9n-t_b2w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="auw-4hbir"/><path class="a9n-t_b2w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:discover"} {...others} />);
}

export default Component;
