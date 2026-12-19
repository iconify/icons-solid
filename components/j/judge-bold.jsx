import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/ny7p50b8p.css';
import '../../css/f/fs5pnw42y.css';
import '../../css/s/s7vckab4f.css';
import '../../css/r/rmccdy1jv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ny7p50b8p"/><path class="fs5pnw42y"/><path class="s7vckab4f"/><path class="rmccdy1jv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:judge-bold"} {...others} />);
}

export default Component;
