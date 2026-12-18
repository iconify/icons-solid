import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x_97n0bva.css';
import '../../css/e/e6cpdl9hj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x_97n0bva"/><path class="e6cpdl9hj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:eraser-line-contrast"} {...others} />);
}

export default Component;
