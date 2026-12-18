import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k3c2-zbjm.css';
import '../../css/i/iev7wk9-m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k3c2-zbjm"/><path class="iev7wk9-m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:check-tick-circle-duo-solid"} {...others} />);
}

export default Component;
