import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lrwoe0byy.css';
import '../../css/b/bzrukg7xz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lrwoe0byy"/><path class="bzrukg7xz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messages-2-broken"} {...others} />);
}

export default Component;
