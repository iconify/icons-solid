import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/a/a69b0yjaw.css';
import '../../css/r/rauew4b5i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="a69b0yjaw"/><path class="rauew4b5i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user"} {...others} />);
}

export default Component;
