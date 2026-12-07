import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fy5fo_y_d.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fy5fo_y_d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:circle-arrow-up-left-exit"} {...others} />);
}

export default Component;
