import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zb9zubt2z.css';
import '../../css/m/m2dscqbnj.css';
import '../../css/c/ca0txygcm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zb9zubt2z"/><path class="m2dscqbnj"/><path class="ca0txygcm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:shopping-cart-solid"} {...others} />);
}

export default Component;
