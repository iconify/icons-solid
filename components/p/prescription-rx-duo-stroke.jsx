import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kj3jf2bge.css';
import '../../css/e/exz4s0b7t.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kj3jf2bge"/><path class="exz4s0b7t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:prescription-rx-duo-stroke"} {...others} />);
}

export default Component;
