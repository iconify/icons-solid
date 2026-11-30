import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gp_8x1bzb.css';
import '../../css/z/z0b6c2ukf.css';
import '../../css/s/sfcw02sow.css';
import '../../css/e/ezf1a9bqf.css';
import '../../css/v/vf33k6wbx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="gp_8x1bzb"><path class="z0b6c2ukf"/><path class="sfcw02sow"/><path class="ezf1a9bqf"/><path class="vf33k6wbx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-column-increasing"} {...others} />);
}

export default Component;
