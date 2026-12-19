import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/j/jdz-1nwwa.css';
import '../../css/u/u-ohdfa1t.css';
import '../../css/t/th86gdnil.css';
import '../../css/l/l7-uh0b2c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="jdz-1nwwa"/><path class="u-ohdfa1t"/><path class="th86gdnil"/><path class="l7-uh0b2c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:windows"} {...others} />);
}

export default Component;
