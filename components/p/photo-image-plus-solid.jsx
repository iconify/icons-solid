import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/flxtim63d.css';
import '../../css/x/xsvlo5liw.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="flxtim63d"/><path class="xsvlo5liw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:photo-image-plus-solid"} {...others} />);
}

export default Component;
