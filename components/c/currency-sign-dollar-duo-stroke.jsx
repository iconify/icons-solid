import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cwo-9rhhi.css';
import '../../css/p/peugvslri.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cwo-9rhhi"/><path class="peugvslri"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:currency-sign-dollar-duo-stroke"} {...others} />);
}

export default Component;
