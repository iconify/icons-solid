import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a0tfjt6du.css';
import '../../css/r/rqlgjmbrv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a0tfjt6du"/><path class="rqlgjmbrv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-twotone"} {...others} />);
}

export default Component;
