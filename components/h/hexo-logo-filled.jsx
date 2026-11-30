import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k8v2lwb_a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k8v2lwb_a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hexo-logo-filled"} {...others} />);
}

export default Component;
