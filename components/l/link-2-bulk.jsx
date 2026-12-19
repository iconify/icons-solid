import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e34otm9di.css';
import '../../css/i/iizceob8x.css';
import '../../css/r/rm09m_1hz.css';
import '../../css/g/go05w_b6r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="e34otm9di"/><path class="iizceob8x"/><path class="rm09m_1hz"/><path class="go05w_b6r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:link-2-bulk"} {...others} />);
}

export default Component;
