import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/f9gbmwy4o.css';
import '../../css/b/b-n8jybyg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="f9gbmwy4o"/><path class="b-n8jybyg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:video-octagon"} {...others} />);
}

export default Component;
