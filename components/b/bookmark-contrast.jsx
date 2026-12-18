import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/klfgjtrik.css';
import '../../css/k/kk5le_bns.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="klfgjtrik"/><path class="kk5le_bns"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:bookmark-contrast"} {...others} />);
}

export default Component;
