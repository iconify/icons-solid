import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vqada8h-s.css';
import '../../css/m/maypgpb1e.css';
import '../../css/t/t-007b-3c.css';
import '../../css/f/fx38fz2eg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vqada8h-s"/><path class="maypgpb1e"/><path class="t-007b-3c"/><path class="fx38fz2eg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:book"} {...others} />);
}

export default Component;
