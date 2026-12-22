import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vh9pzj-zc.css';
import '../../css/o/oxi117x2f.css';
import '../../css/l/lk-m_nanh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="vh9pzj-zc"/><path class="oxi117x2f"/><path class="lk-m_nanh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-search"} {...others} />);
}

export default Component;
