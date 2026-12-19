import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vgw7i4e_t.css';
import '../../css/y/y5u_trhqa.css';
import '../../css/b/b8t7otk6l.css';
import '../../css/g/gj5j6cbpo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vgw7i4e_t"/><path class="y5u_trhqa"/><path class="b8t7otk6l"/><path class="gj5j6cbpo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-zoom-in-2-broken"} {...others} />);
}

export default Component;
