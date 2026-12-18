import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qszk9bb1b.css';
import '../../css/w/w4e-7nruw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qszk9bb1b"/><path class="w4e-7nruw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:apple-logo-duo-stroke"} {...others} />);
}

export default Component;
