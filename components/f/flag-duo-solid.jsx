import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ow4i7ub4e.css';
import '../../css/c/cjut2_b3i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ow4i7ub4e"/><path class="cjut2_b3i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:flag-duo-solid"} {...others} />);
}

export default Component;
