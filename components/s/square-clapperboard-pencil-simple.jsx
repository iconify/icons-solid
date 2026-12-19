import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l11g_sbxp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l11g_sbxp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-clapperboard-pencil-simple"} {...others} />);
}

export default Component;
