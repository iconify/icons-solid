import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dz88bu9_f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dz88bu9_f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:question-mark-circle"} {...others} />);
}

export default Component;
