import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z-a86b9uj.css';
import '../../css/c/cvgwuabsx.css';
import '../../css/l/lezm5ocos.css';
import '../../css/i/ita_91kpt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="z-a86b9uj"><path class="cvgwuabsx"/><path class="lezm5ocos"/></g><path class="ita_91kpt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:shopping-cart-duo-stroke"} {...others} />);
}

export default Component;
