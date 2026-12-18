import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z3rjcccxv.css';
import '../../css/k/kd42674nu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="z3rjcccxv"/><path class="kd42674nu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layer-two-contrast"} {...others} />);
}

export default Component;
