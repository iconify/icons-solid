import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u-hr5_qpv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="u-hr5_qpv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:refine-logo-filled"} {...others} />);
}

export default Component;
