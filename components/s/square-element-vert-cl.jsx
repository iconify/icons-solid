import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bkw-5obvv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bkw-5obvv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-element-vert-cl"} {...others} />);
}

export default Component;
