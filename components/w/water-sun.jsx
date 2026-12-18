import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cyfjeacof.css';
import '../../css/o/o36co80fk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cyfjeacof"/><path class="o36co80fk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:water-sun"} {...others} />);
}

export default Component;
