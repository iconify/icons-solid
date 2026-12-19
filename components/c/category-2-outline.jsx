import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qyyhfnb7a.css';
import '../../css/r/rgj48jfdl.css';
import '../../css/h/hzp9jpbyj.css';
import '../../css/j/jnecarbtn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qyyhfnb7a"/><path class="rgj48jfdl"/><path class="hzp9jpbyj"/><path class="jnecarbtn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:category-2-outline"} {...others} />);
}

export default Component;
