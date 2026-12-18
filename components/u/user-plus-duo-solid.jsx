import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lwkpc8b0u.css';
import '../../css/s/s9dapvbap.css';
import '../../css/r/r1i0xrbtx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lwkpc8b0u"/><path class="s9dapvbap"/><path class="r1i0xrbtx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user-plus-duo-solid"} {...others} />);
}

export default Component;
