import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d_8miphzt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d_8miphzt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:square-forbid-2-filled"} {...others} />);
}

export default Component;
