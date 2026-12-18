import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k8kfeqx8o.css';
import '../../css/e/ebooc3buu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k8kfeqx8o"/><path clip-rule="evenodd" class="ebooc3buu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:home-duo-solid"} {...others} />);
}

export default Component;
