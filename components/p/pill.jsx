import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/snn5dfm_n.css';
import '../../css/o/o3-aphbhd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="snn5dfm_n"/><path class="o3-aphbhd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:pill"} {...others} />);
}

export default Component;
