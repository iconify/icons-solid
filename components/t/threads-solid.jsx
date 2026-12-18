import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w_7go3bpc.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="w_7go3bpc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:threads-solid"} {...others} />);
}

export default Component;
