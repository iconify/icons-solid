import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p_1tfnbol.css';
import '../../css/b/b5crp-bkf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p_1tfnbol"/><path class="b5crp-bkf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sticker-smile"} {...others} />);
}

export default Component;
