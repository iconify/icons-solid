import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tg9x-ybvq.css';
import '../../css/u/uulo2fbua.css';
import '../../css/i/iejumf4qc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tg9x-ybvq"/><path class="uulo2fbua"/><path class="iejumf4qc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:folder-add-2"} {...others} />);
}

export default Component;
