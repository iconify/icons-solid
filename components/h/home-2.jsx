import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l7hkdrlqk.css';
import '../../css/v/vq2o2pbhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l7hkdrlqk"/><path class="vq2o2pbhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-2"} {...others} />);
}

export default Component;
