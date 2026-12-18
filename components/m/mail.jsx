import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/smimb8itv.css';
import '../../css/r/r4m9xvpxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="smimb8itv"/><path class="r4m9xvpxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mail"} {...others} />);
}

export default Component;
