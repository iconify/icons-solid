import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qvux2ru8s.css';
import '../../css/t/tyldiqsoc.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="qvux2ru8s"/><path class="tyldiqsoc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:droplet"} {...others} />);
}

export default Component;
