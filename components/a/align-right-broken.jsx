import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_idf1w9j.css';
import '../../css/e/exxav_b0h.css';
import '../../css/y/ykbflfbip.css';
import '../../css/v/vsj1x5b_z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i_idf1w9j"/><path class="exxav_b0h"/><path class="ykbflfbip"/><path class="vsj1x5b_z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-right-broken"} {...others} />);
}

export default Component;
