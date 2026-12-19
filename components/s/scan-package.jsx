import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y1v86abpj.css';
import '../../css/s/sugtx2bid.css';
import '../../css/u/uzmclv6tb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y1v86abpj"/><rect class="sugtx2bid"/><path class="uzmclv6tb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:scan-package"} {...others} />);
}

export default Component;
