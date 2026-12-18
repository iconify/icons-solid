import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xkd2s70gy.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="xkd2s70gy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:copy-copied-solid"} {...others} />);
}

export default Component;
