import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b0z_7v6dv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b0z_7v6dv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:longhorn-logo-filled"} {...others} />);
}

export default Component;
