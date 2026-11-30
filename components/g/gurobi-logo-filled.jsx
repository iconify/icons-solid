import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a49bcw2uz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a49bcw2uz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:gurobi-logo-filled"} {...others} />);
}

export default Component;
