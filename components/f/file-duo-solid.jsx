import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dds1yxboi.css';
import '../../css/u/uiuvwbb-n.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="dds1yxboi"/><path class="uiuvwbb-n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:file-duo-solid"} {...others} />);
}

export default Component;
