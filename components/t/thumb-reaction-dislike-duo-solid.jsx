import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lcib_dojf.css';
import '../../css/d/d11k3yqae.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lcib_dojf"/><path class="d11k3yqae"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:thumb-reaction-dislike-duo-solid"} {...others} />);
}

export default Component;
