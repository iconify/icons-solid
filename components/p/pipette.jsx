import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fd7yiyb4f.css';
import '../../css/h/hf_fx_50w.css';
import '../../css/g/grnflcvyb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fd7yiyb4f"/><path class="hf_fx_50w"/><path class="grnflcvyb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:pipette"} {...others} />);
}

export default Component;
