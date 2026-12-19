import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l86mwbcyl.css';
import '../../css/v/vgdfj-0zd.css';
import '../../css/g/g0q1shb7i.css';
import '../../css/c/c7ccjpk-r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="l86mwbcyl"/><path class="vgdfj-0zd"/><path class="g0q1shb7i"/><path class="c7ccjpk-r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:recovery-convert-bold"} {...others} />);
}

export default Component;
