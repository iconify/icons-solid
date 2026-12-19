import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/r75ljsbad.css';
import '../../css/v/vjo6qxzvf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="r75ljsbad"/><path class="vjo6qxzvf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dislike"} {...others} />);
}

export default Component;
