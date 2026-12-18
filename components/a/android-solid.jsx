import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ob-nkobku.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="ob-nkobku"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:android-solid"} {...others} />);
}

export default Component;
