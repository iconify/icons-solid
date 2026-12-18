import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ccmyd6bzy.css';
import '../../css/o/ojv2i-bxi.css';
import '../../css/o/o2446pryt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ccmyd6bzy"/><path class="ojv2i-bxi"/><path class="o2446pryt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:text"} {...others} />);
}

export default Component;
