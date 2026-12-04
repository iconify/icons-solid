import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tb2bt3bvc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tb2bt3bvc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:3d-printer-extruder"} {...others} />);
}

export default Component;
