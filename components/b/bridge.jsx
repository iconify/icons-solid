import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c9f_s7bqt.css';
import '../../css/u/uw5rj4_9x.css';
import '../../css/u/uy5h9v1dx.css';
import '../../css/u/ud7p39bfd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c9f_s7bqt"/><path class="uw5rj4_9x"/><path class="uy5h9v1dx"/><path class="ud7p39bfd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bridge"} {...others} />);
}

export default Component;
