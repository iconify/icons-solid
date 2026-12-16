import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fohz--jxx.css';
import '../../css/s/s4sbqyblw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="fohz--jxx"/><path class="s4sbqyblw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:eclipse"} {...others} />);
}

export default Component;
