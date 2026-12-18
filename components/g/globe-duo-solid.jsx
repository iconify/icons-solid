import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k3c2-zbjm.css';
import '../../css/e/e8o6lzysp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k3c2-zbjm"/><path class="e8o6lzysp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:globe-duo-solid"} {...others} />);
}

export default Component;
