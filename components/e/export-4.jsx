import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ycd_3tmsn.css';
import '../../css/s/sgly_2jbe.css';
import '../../css/t/thqu6wrlm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ycd_3tmsn"/><path class="sgly_2jbe"/><path class="thqu6wrlm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:export-4"} {...others} />);
}

export default Component;
