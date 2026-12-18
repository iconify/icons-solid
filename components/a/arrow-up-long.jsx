import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sz9h_83gk.css';
import '../../css/o/ojv2i-bxi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sz9h_83gk"/><path class="ojv2i-bxi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-up-long"} {...others} />);
}

export default Component;
