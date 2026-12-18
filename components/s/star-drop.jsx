import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o63zcjbok.css';
import '../../css/w/wysp4105r.css';
import '../../css/l/laqqp5b-s.css';
import '../../css/b/btf_-kehj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o63zcjbok"/><path class="wysp4105r"/><path class="laqqp5b-s"/><path class="btf_-kehj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:star-drop"} {...others} />);
}

export default Component;
