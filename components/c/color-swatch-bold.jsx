import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o6a3awbrb.css';
import '../../css/z/zh6gwiunw.css';
import '../../css/f/fy_tjjfgs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="o6a3awbrb"/><path class="zh6gwiunw"/><path class="fy_tjjfgs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:color-swatch-bold"} {...others} />);
}

export default Component;
