import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g96h_1f8l.css';
import '../../css/k/k9x096b7p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g96h_1f8l"/><path class="k9x096b7p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:file-axis-3d"} {...others} />);
}

export default Component;
