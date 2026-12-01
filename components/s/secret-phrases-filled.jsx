import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v1f2d4y_j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="v1f2d4y_j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:secret-phrases-filled"} {...others} />);
}

export default Component;
