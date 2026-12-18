import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a77_92b_h.css';
import '../../css/l/lblthjb5j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a77_92b_h"/><path class="lblthjb5j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:volume-two-duo-solid"} {...others} />);
}

export default Component;
