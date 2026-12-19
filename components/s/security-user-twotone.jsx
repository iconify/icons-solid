import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gldh0u24r.css';
import '../../css/b/b7l3mub2f.css';
import '../../css/l/lpvyr-bgt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gldh0u24r"/><path class="b7l3mub2f"/><path class="lpvyr-bgt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-user-twotone"} {...others} />);
}

export default Component;
