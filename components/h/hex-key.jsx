import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bk6s3g_0u.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bk6s3g_0u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hex-key"} {...others} />);
}

export default Component;
