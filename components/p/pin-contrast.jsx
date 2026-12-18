import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q5ebqzbin.css';
import '../../css/a/azbmbwb1y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q5ebqzbin"/><path class="azbmbwb1y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:pin-contrast"} {...others} />);
}

export default Component;
