import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iivvo32_r.css';
import '../../css/c/ca9mqx36y.css';
import '../../css/z/z3cl58fdh.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="iivvo32_r"/><path class="ca9mqx36y"/><path class="z3cl58fdh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:hack"} {...others} />);
}

export default Component;
