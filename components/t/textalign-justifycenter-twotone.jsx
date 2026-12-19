import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kaneucc_s.css';
import '../../css/v/v3dl4wbol.css';
import '../../css/x/xcja4qb9i.css';
import '../../css/q/q9be_p_mu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kaneucc_s"/><path class="v3dl4wbol"/><path class="xcja4qb9i"/><path class="q9be_p_mu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-justifycenter-twotone"} {...others} />);
}

export default Component;
