import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yictbac2q.css';
import '../../css/k/kx9cb-w-s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yictbac2q"/><path class="kx9cb-w-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:repeat-2"} {...others} />);
}

export default Component;
