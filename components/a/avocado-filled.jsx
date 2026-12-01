import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gj1v4gwdx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gj1v4gwdx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:avocado-filled"} {...others} />);
}

export default Component;
