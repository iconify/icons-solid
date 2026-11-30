import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qpm6s_j-f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qpm6s_j-f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:elm-logo-filled"} {...others} />);
}

export default Component;
