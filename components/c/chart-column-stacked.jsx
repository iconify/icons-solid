import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gp_8x1bzb.css';
import '../../css/z/z0b6c2ukf.css';
import '../../css/s/sfcw02sow.css';
import '../../css/v/vt7yeckla.css';
import '../../css/s/sz1x06iiu.css';
import '../../css/n/nd7ybxbhl.css';
import '../../css/j/jaqkp4icj.css';
import '../../css/l/lckakmbbg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="gp_8x1bzb"><path class="z0b6c2ukf"/><path class="sfcw02sow"/><path class="vt7yeckla"/><path class="sz1x06iiu"/><path class="nd7ybxbhl"/><path class="jaqkp4icj"/><path class="lckakmbbg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-column-stacked"} {...others} />);
}

export default Component;
