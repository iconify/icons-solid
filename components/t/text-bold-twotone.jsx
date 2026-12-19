import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tnd5z9g5a.css';
import '../../css/g/g2mnggbco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tnd5z9g5a"/><path class="g2mnggbco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:text-bold-twotone"} {...others} />);
}

export default Component;
