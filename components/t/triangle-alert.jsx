import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wwxd6pzli.css';
import '../../css/s/s6fa2obmc.css';
import '../../css/a/aqbsbnb7c.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="wwxd6pzli"/><path class="s6fa2obmc"/><path class="aqbsbnb7c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:triangle-alert"} {...others} />);
}

export default Component;
