import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ae98kabna.css';
import '../../css/g/g8nz4y68c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ae98kabna"/><path class="g8nz4y68c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:safe-home-twotone"} {...others} />);
}

export default Component;
