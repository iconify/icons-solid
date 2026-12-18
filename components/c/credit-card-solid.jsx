import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ywttkpgfq.css';
import '../../css/z/z_o5voskt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ywttkpgfq"/><path clip-rule="evenodd" class="z_o5voskt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:credit-card-solid"} {...others} />);
}

export default Component;
