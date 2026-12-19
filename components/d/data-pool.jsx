import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p21h2ngwg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p21h2ngwg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:data-pool"} {...others} />);
}

export default Component;
