import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rb1iqpbcl.css';
import '../../css/d/djsrlxbpe.css';
import '../../css/z/zf71-acwb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rb1iqpbcl"/><path class="djsrlxbpe"/><path class="zf71-acwb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:mobile-store"} {...others} />);
}

export default Component;
