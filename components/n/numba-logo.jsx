import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j72_zi9dv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j72_zi9dv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:numba-logo"} {...others} />);
}

export default Component;
