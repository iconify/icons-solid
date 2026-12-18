import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s3emi36_s.css';
import '../../css/n/necj_vbcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s3emi36_s"/><path class="necj_vbcc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-u-down-left"} {...others} />);
}

export default Component;
