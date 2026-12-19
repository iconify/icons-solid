import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lut5y628a.css';
import '../../css/e/ervjfekub.css';
import '../../css/g/gj5j6cbpo.css';
import '../../css/j/j42-atn4l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lut5y628a"/><path class="ervjfekub"/><path class="gj5j6cbpo"/><path class="j42-atn4l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-favorite-2-broken"} {...others} />);
}

export default Component;
