import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/ttg452bci.css';
import '../../css/y/yiowuricx.css';
import '../../css/u/u254hxatg.css';
import '../../css/a/a93s-fbqv.css';
import '../../css/l/lj7xxnx4j.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="ttg452bci"/><path class="yiowuricx"/><path class="u254hxatg"/><path class="a93s-fbqv"/><path class="lj7xxnx4j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:password"} {...others} />);
}

export default Component;
