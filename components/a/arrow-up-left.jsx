import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/um3_yac2b.css';
import '../../css/k/kxyn0kbka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="um3_yac2b"/><path class="kxyn0kbka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-up-left"} {...others} />);
}

export default Component;
