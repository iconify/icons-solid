import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e8mlihbci.css';
import '../../css/n/no5pa-b4b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="e8mlihbci"/><path clip-rule="evenodd" class="no5pa-b4b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:photo-image-duo-solid"} {...others} />);
}

export default Component;
