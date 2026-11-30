import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/ttg452bci.css';
import '../../css/m/m43x4cbue.css';
import '../../css/z/zn57bebij.css';
import '../../css/g/gi17a0b6a.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="ttg452bci"/><path class="m43x4cbue"/><path class="zn57bebij"/><path class="gi17a0b6a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:signature"} {...others} />);
}

export default Component;
