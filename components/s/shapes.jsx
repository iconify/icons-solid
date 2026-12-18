import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rfj7njbzp.css';
import '../../css/g/gt69hobsi.css';
import '../../css/y/ys8zvrbek.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rfj7njbzp"/><path class="gt69hobsi"/><path class="ys8zvrbek"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:shapes"} {...others} />);
}

export default Component;
