import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b5m_2n_0b.css';
import '../../css/e/el5vrdb0r.css';
import '../../css/m/mm675rbno.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="b5m_2n_0b"/><path class="el5vrdb0r"/><path class="mm675rbno"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:danger-outline"} {...others} />);
}

export default Component;
