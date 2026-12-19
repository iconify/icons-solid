import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/atgo7wbsc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="atgo7wbsc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-3-bold"} {...others} />);
}

export default Component;
