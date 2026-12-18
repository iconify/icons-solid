import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rh2f-3b7v.css';
import '../../css/x/xs0kat2si.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rh2f-3b7v"/><path class="xs0kat2si"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:pinterest-duo-stroke"} {...others} />);
}

export default Component;
