import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/ajn2m8bhm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ajn2m8bhm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:quantum-ai"} {...others} />);
}

export default Component;
