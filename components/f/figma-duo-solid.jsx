import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p-tjw2yxe.css';
import '../../css/x/xpetx2bhi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p-tjw2yxe"/><path class="xpetx2bhi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:figma-duo-solid"} {...others} />);
}

export default Component;
