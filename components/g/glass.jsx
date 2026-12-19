import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/crzhtvb1d.css';
import '../../css/b/bmdzu9bfg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="crzhtvb1d"/><path class="bmdzu9bfg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:glass"} {...others} />);
}

export default Component;
