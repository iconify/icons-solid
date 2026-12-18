import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k5e-p_2ux.css';
import '../../css/i/imf2q4bjc.css';
import '../../css/v/vec_4o22e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k5e-p_2ux"/><path class="imf2q4bjc"/><path class="vec_4o22e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:rocket-ship-duo-solid"} {...others} />);
}

export default Component;
